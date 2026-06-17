package com.foodflow.controller;

import com.foodflow.common.Result;
import com.foodflow.entity.Rider;
import com.foodflow.service.RiderService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 配送员控制器
 * GET /api/riders
 */
@RestController
@RequestMapping("/api/riders")
@RequiredArgsConstructor
public class RiderController {

    private final RiderService riderService;

    /** GET /api/riders */
    @GetMapping
    public Result<List<Rider>> list() {
        return Result.ok(riderService.listAll());
    }
}
