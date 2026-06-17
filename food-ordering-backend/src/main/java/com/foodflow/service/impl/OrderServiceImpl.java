package com.foodflow.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.foodflow.common.BusinessException;
import com.foodflow.common.PageResult;
import com.foodflow.dto.OrderCreateDTO;
import com.foodflow.entity.*;
import com.foodflow.mapper.*;
import com.foodflow.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderMapper orderMapper;
    private final OrderItemMapper orderItemMapper;
    private final DishMapper dishMapper;
    private final StoreMapper storeMapper;
    private final RiderMapper riderMapper;

    /** 閺堝鏅ラ惃鍕Ц閹焦绁︽潪?*/
    private static final List<String> VALID_STATUSES = Arrays.asList(
            "pending", "accepted", "delivering", "completed", "cancelled"
    );

    @Override
    @Transactional
    public Order create(OrderCreateDTO dto, Long userId) {
        // 閺嶏繝鐛欓梻銊ョ暗
        Store store = storeMapper.selectById(dto.getStoreId());
        if (store == null) throw new BusinessException(404, "闂傘劌绨垫稉宥呯摠閸?);

        // 鐠侊紕鐣婚幀濠氬櫨妫?        BigDecimal totalAmount = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>();

        for (OrderCreateDTO.OrderItemDTO item : dto.getItems()) {
            Dish dish = dishMapper.selectById(item.getDishId());
            if (dish == null) throw new BusinessException(404, "閼挎粌鎼?" + item.getDishId() + " 娑撳秴鐡ㄩ崷?);
            if (!"on".equals(dish.getStatus())) throw new BusinessException(400, "閼挎粌鎼?" + dish.getName() + " 瀹歌弓绗呴弸?);

            BigDecimal itemTotal = dish.getPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
            totalAmount = totalAmount.add(itemTotal);

            OrderItem orderItem = new OrderItem();
            orderItem.setDishId(dish.getId());
            orderItem.setDishName(dish.getName());
            orderItem.setDishImage(dish.getImage());
            orderItem.setPrice(dish.getPrice());
            orderItem.setQuantity(item.getQuantity());
            orderItems.add(orderItem);
        }

        // 闁板秹鈧浇鍨?        BigDecimal deliveryFee = store.getDeliveryFee() != null ? store.getDeliveryFee() : BigDecimal.valueOf(5);
        // 濠娾€冲櫤閿涙碍寮?0閸?
        BigDecimal discount = totalAmount.compareTo(BigDecimal.valueOf(50)) >= 0
                ? BigDecimal.valueOf(8) : BigDecimal.ZERO;
        BigDecimal finalAmount = totalAmount.add(deliveryFee).subtract(discount);

        // 閸掓稑缂撶拋銏犲礋
        Order order = new Order();
        order.setUserId(userId);
        order.setStoreId(dto.getStoreId());
        order.setStoreName(store.getName());
        order.setTotalAmount(totalAmount);
        order.setDeliveryFee(deliveryFee);
        order.setDiscount(discount);
        order.setFinalAmount(finalAmount);
        order.setStatus("pending");
        order.setPaymentStatus("unpaid");
        order.setDeliveryAddress(dto.getDeliveryAddress());
        order.setContactPhone(dto.getContactPhone());
        order.setNote(dto.getNote());
        orderMapper.insert(order);

        // 娣囨繂鐡ㄧ拋銏犲礋閺勫海绮?        for (OrderItem item : orderItems) {
            item.setOrderId(order.getId());
            orderItemMapper.insert(item);
        }

        return order;
    }

    @Override
    public PageResult<Order> page(String status, int pageNum, int pageSize, String role) {
        LambdaQueryWrapper<Order> wrapper = new LambdaQueryWrapper<>();
        if (status != null && !status.isEmpty()) {
            wrapper.eq(Order::getStatus, status);
        }
        wrapper.orderByDesc(Order::getCreatedAt);

        Page<Order> mpPage = orderMapper.selectPage(new Page<>(pageNum, pageSize), wrapper);

        // 娑撶儤鐦℃稉顏囶吂閸楁洖濮炴潪鑺ユ缂?        for (Order order : mpPage.getRecords()) {
            List<OrderItem> items = orderItemMapper.selectList(
                    new LambdaQueryWrapper<OrderItem>().eq(OrderItem::getOrderId, order.getId())
            );
            order.setItems(items);
            // 闁俺绻?items 閸掓銆冮梻瀛樺复閹绘劒绶甸弫鐗堝祦閿涘牆澧犵粩?OrderTable 闂団偓鐟?items 鐎涙顔岄敍?        }

        return PageResult.of(mpPage.getRecords(), mpPage.getCurrent(), mpPage.getSize(), mpPage.getTotal());
    }

    @Override
    public Order updateStatus(Long id, String status) {
        Order order = orderMapper.selectById(id);
        if (order == null) throw new BusinessException(404, "鐠併垹宕熸稉宥呯摠閸?);
        if (!VALID_STATUSES.contains(status)) throw new BusinessException(400, "閺冪姵鏅ラ惃鍕吂閸楁洜濮搁幀?);

        order.setStatus(status);
        orderMapper.updateById(order);
        return order;
    }

    @Override
    @Transactional
    public Order pay(Long orderId) {
        Order order = orderMapper.selectById(orderId);
        if (order == null) throw new BusinessException(404, "鐠併垹宕熸稉宥呯摠閸?);
        if (!"pending".equals(order.getStatus())) throw new BusinessException(400, "鐠併垹宕熼悩鑸碘偓浣风瑝濮濓絿鈥?);

        order.setStatus("accepted");
        order.setPaymentStatus("paid");
        order.setPaidAt(LocalDateTime.now());
        orderMapper.updateById(order);

        // 婢х偛濮為懣婊冩惂闁库偓闁?        List<OrderItem> items = orderItemMapper.selectList(
                new LambdaQueryWrapper<OrderItem>().eq(OrderItem::getOrderId, orderId)
        );
        for (OrderItem item : items) {
            Dish dish = dishMapper.selectById(item.getDishId());
            if (dish != null) {
                dish.setSales(dish.getSales() + item.getQuantity());
                dishMapper.updateById(dish);
            }
        }

        return order;
    }

    @Override
    public Order assignRider(Long orderId, Long riderId) {
        Order order = orderMapper.selectById(orderId);
        if (order == null) throw new BusinessException(404, "鐠併垹宕熸稉宥呯摠閸?);

        Rider rider = riderMapper.selectById(riderId);
        if (rider == null) throw new BusinessException(404, "闁板秹鈧礁鎲虫稉宥呯摠閸?);

        order.setRiderId(rider.getId());
        order.setRiderName(rider.getName());
        order.setRiderPhone(rider.getPhone());
        order.setStatus("delivering");
        orderMapper.updateById(order);

        // 閺囧瓨鏌婇柊宥夆偓浣告喅閻樿埖鈧?        rider.setCurrentOrders(rider.getCurrentOrders() + 1);
        rider.setStatus("busy");
        riderMapper.updateById(rider);

        return order;
    }
}
