package com.foodflow.vo;

import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
public class DashboardVO {
    private long todayOrders;
    private BigDecimal todayRevenue;
    private long totalDishes;
    private long totalStores;
    private long activeUsers;
    private double orderGrowth;
    private double revenueGrowth;
    private List<PopularDish> popularDishes;
    private List<RevenueChartItem> revenueChart;
    private List<OrderChartItem> orderChart;

    @Data @Builder
    public static class PopularDish { private String name; private long sales; }
    @Data @Builder
    public static class RevenueChartItem { private String date; private BigDecimal amount; }
    @Data @Builder
    public static class OrderChartItem { private String date; private long count; }
}
