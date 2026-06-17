package com.foodflow.controller;

import com.foodflow.common.Result;
import com.foodflow.service.DashboardService;
import com.foodflow.vo.DashboardVO;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

/**
 * Dashboard 统计控制器
 * GET /api/dashboard/stats
 */
@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    /** GET /api/dashboard/stats */
    @GetMapping("/stats")
    public Result<DashboardVO> stats() {
        return Result.ok(dashboardService.getStats());
    }
}
