package com.foodflow.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.foodflow.entity.Order;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Mapper
public interface OrderMapper extends BaseMapper<Order> {

    /** 统计今日订单数 */
    @Select("SELECT COUNT(*) FROM `order` WHERE deleted = 0 AND DATE(created_at) = CURDATE()")
    long countTodayOrders();

    /** 统计今日销售额 */
    @Select("SELECT COALESCE(SUM(final_amount), 0) FROM `order` WHERE deleted = 0 AND DATE(created_at) = CURDATE() AND payment_status = 'paid'")
    BigDecimal sumTodayRevenue();

    /** 统计昨日订单数 */
    @Select("SELECT COUNT(*) FROM `order` WHERE deleted = 0 AND DATE(created_at) = DATE_SUB(CURDATE(), INTERVAL 1 DAY)")
    long countYesterdayOrders();

    /** 统计昨日销售额 */
    @Select("SELECT COALESCE(SUM(final_amount), 0) FROM `order` WHERE deleted = 0 AND DATE(created_at) = DATE_SUB(CURDATE(), INTERVAL 1 DAY) AND payment_status = 'paid'")
    BigDecimal sumYesterdayRevenue();

    /** 近7天每日订单数 */
    @Select("SELECT DATE(created_at) as date, COUNT(*) as count FROM `order` " +
            "WHERE deleted = 0 AND created_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY) " +
            "GROUP BY DATE(created_at) ORDER BY DATE(created_at)")
    java.util.List<java.util.Map<String, Object>> dailyOrderCount();

    /** 近7天每日销售额 */
    @Select("SELECT DATE(created_at) as date, COALESCE(SUM(final_amount), 0) as amount FROM `order` " +
            "WHERE deleted = 0 AND payment_status = 'paid' AND created_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY) " +
            "GROUP BY DATE(created_at) ORDER BY DATE(created_at)")
    java.util.List<java.util.Map<String, Object>> dailyRevenue();
}
