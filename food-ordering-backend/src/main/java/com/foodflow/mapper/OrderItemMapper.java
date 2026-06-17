package com.foodflow.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.foodflow.entity.OrderItem;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;
import java.util.List;
import java.util.Map;

@Mapper
public interface OrderItemMapper extends BaseMapper<OrderItem> {
    @Select("SELECT d.name, d.sales FROM dish d WHERE d.deleted = 0 AND d.status = 'on' ORDER BY d.sales DESC LIMIT 5")
    List<Map<String, Object>> selectPopularDishes();
}
