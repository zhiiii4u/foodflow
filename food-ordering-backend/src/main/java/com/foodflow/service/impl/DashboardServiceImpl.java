package com.foodflow.service.impl;

import com.foodflow.mapper.*;
import com.foodflow.service.DashboardService;
import com.foodflow.vo.DashboardVO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.TextStyle;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final OrderMapper orderMapper;
    private final DishMapper dishMapper;
    private final StoreMapper storeMapper;
    private final UserMapper userMapper;
    private final OrderItemMapper orderItemMapper;

    @Override
    public DashboardVO getStats() {
        // 今日统计
        long todayOrders = orderMapper.countTodayOrders();
        BigDecimal todayRevenue = orderMapper.sumTodayRevenue();
        long yesterdayOrders = orderMapper.countYesterdayOrders();
        BigDecimal yesterdayRevenue = orderMapper.sumYesterdayRevenue();

        // 增长率
        double orderGrowth = yesterdayOrders > 0
                ? ((double)(todayOrders - yesterdayOrders) / yesterdayOrders) * 100 : 0;
        double revenueGrowth = yesterdayRevenue.compareTo(BigDecimal.ZERO) > 0
                ? todayRevenue.subtract(yesterdayRevenue).doubleValue() / yesterdayRevenue.doubleValue() * 100 : 0;

        // 总数
        long totalDishes = dishMapper.countTotal();
        long totalStores = storeMapper.selectCount(null);
        long activeUsers = userMapper.selectCount(null);

        // 热门菜品
        List<Map<String, Object>> popularData = orderItemMapper.selectPopularDishes();
        List<DashboardVO.PopularDish> popularDishes = popularData.stream()
                .map(m -> DashboardVO.PopularDish.builder()
                        .name((String) m.get("name"))
                        .sales(((Number) m.get("sales")).longValue())
                        .build())
                .collect(Collectors.toList());

        // 近7天图表数据
        List<DashboardVO.RevenueChartItem> revenueChart = buildRevenueChart();
        List<DashboardVO.OrderChartItem> orderChart = buildOrderChart();

        return DashboardVO.builder()
                .todayOrders(todayOrders)
                .todayRevenue(todayRevenue)
                .totalDishes(totalDishes)
                .totalStores(totalStores)
                .activeUsers(activeUsers)
                .orderGrowth(Math.round(orderGrowth * 10) / 10.0)
                .revenueGrowth(Math.round(revenueGrowth * 10) / 10.0)
                .popularDishes(popularDishes)
                .revenueChart(revenueChart)
                .orderChart(orderChart)
                .build();
    }

    private List<DashboardVO.RevenueChartItem> buildRevenueChart() {
        List<Map<String, Object>> raw = orderMapper.dailyRevenue();
        Map<String, BigDecimal> dataMap = new LinkedHashMap<>();
        for (Map<String, Object> row : raw) {
            String date = row.get("date").toString();
            dataMap.put(date, (BigDecimal) row.get("amount"));
        }

        // 补全7天
        List<DashboardVO.RevenueChartItem> chart = new ArrayList<>();
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        for (int i = 6; i >= 0; i--) {
            LocalDate d = LocalDate.now().minusDays(i);
            String key = d.format(fmt);
            String label = d.getDayOfWeek().getDisplayName(TextStyle.FULL, Locale.CHINESE);
            BigDecimal amount = dataMap.getOrDefault(key, BigDecimal.ZERO);
            chart.add(DashboardVO.RevenueChartItem.builder().date(label).amount(amount).build());
        }
        return chart;
    }

    private List<DashboardVO.OrderChartItem> buildOrderChart() {
        List<Map<String, Object>> raw = orderMapper.dailyOrderCount();
        Map<String, Long> dataMap = new LinkedHashMap<>();
        for (Map<String, Object> row : raw) {
            String date = row.get("date").toString();
            dataMap.put(date, ((Number) row.get("count")).longValue());
        }

        List<DashboardVO.OrderChartItem> chart = new ArrayList<>();
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        for (int i = 6; i >= 0; i--) {
            LocalDate d = LocalDate.now().minusDays(i);
            String key = d.format(fmt);
            String label = d.getDayOfWeek().getDisplayName(TextStyle.FULL, Locale.CHINESE);
            long count = dataMap.getOrDefault(key, 0L);
            chart.add(DashboardVO.OrderChartItem.builder().date(label).count(count).build());
        }
        return chart;
    }
}
