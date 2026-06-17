package com.foodflow.controller;

import com.foodflow.common.PageResult;
import com.foodflow.common.Result;
import com.foodflow.dto.StoreDTO;
import com.foodflow.entity.Store;
import com.foodflow.service.StoreService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

/**
 * 门店控制器
 * GET  /api/stores          - 公开访问（列表）
 * GET  /api/stores/{id}     - 公开访问（详情）
 * POST /api/stores          - 商家端
 * PUT  /api/stores/{id}     - 商家端
 */
@RestController
@RequestMapping("/api/stores")
@RequiredArgsConstructor
public class StoreController {

    private final StoreService storeService;

    /** GET /api/stores?page=1&pageSize=10&keyword=&sort=rating */
    @GetMapping
    public Result<PageResult<Store>> list(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @RequestParam(required = false) String keyword,
            @RequestParam(defaultValue = "rating") String sort) {
        return Result.ok(storeService.page(page, pageSize, keyword, sort));
    }

    /** GET /api/stores/{id} */
    @GetMapping("/{id}")
    public Result<Store> detail(@PathVariable Long id) {
        return Result.ok(storeService.getById(id));
    }

    /** POST /api/stores (商家端) */
    @PostMapping
    @PreAuthorize("hasRole('MERCHANT')")
    public Result<Store> create(@Valid @RequestBody StoreDTO dto) {
        return Result.ok("创建成功", storeService.create(dto));
    }

    /** PUT /api/stores/{id} (商家端) */
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('MERCHANT')")
    public Result<Store> update(@PathVariable Long id, @Valid @RequestBody StoreDTO dto) {
        return Result.ok("更新成功", storeService.update(id, dto));
    }
}
