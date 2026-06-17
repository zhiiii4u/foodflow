package com.foodflow.service;

import com.foodflow.common.PageResult;
import com.foodflow.dto.OrderCreateDTO;
import com.foodflow.entity.Order;

public interface OrderService {
    Order create(OrderCreateDTO dto, Long userId);
    PageResult<Order> page(String status, int page, int pageSize, String role);
    Order updateStatus(Long id, String status);
    Order pay(Long orderId);
    Order assignRider(Long orderId, Long riderId);
}
