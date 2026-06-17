package com.foodflow.controller;

import com.foodflow.common.PageResult;
import com.foodflow.common.Result;
import com.foodflow.dto.DishDTO;
import com.foodflow.entity.Dish;
import com.foodflow.service.DishService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

/**
 * 菜品控制器
 * GET    /api/dishes           - 公开访问
 * POST   /api/dishes           - 商家端
 * PUT    /api/dishes/{id}      - 商家端
 * DELETE /api/dishes/{id}      - 商家端
 */
@RestController
@RequestMapping("/api/dishes")
@RequiredArgsConstructor
public class DishController {

    private final DishService dishService;

    /** GET /api/dishes?storeId=&categoryId=&page=1&pageSize=20&keyword= */
    @GetMapping
    public Result<PageResult<Dish>> list(
            @RequestParam(required = false) Long storeId,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "20") int pageSize,
            @RequestParam(required = false) String keyword) {
        return Result.ok(dishService.page(storeId, categoryId, page, pageSize, keyword));
    }

    /** GET /api/dishes/{id} */
    @GetMapping("/{id}")
    public Result<Dish> detail(@PathVariable Long id) {
        return Result.ok(dishService.getById(id));
    }

    /** POST /api/dishes (商家端) */
    @PostMapping
    @PreAuthorize("hasRole('MERCHANT')")
    public Result<Dish> create(@Valid @RequestBody DishDTO dto) {
        return Result.ok("添加成功", dishService.create(dto));
    }

    /** PUT /api/dishes/{id} (商家端) */
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('MERCHANT')")
    public Result<Dish> update(@PathVariable Long id, @Valid @RequestBody DishDTO dto) {
        return Result.ok("更新成功", dishService.update(id, dto));
    }

    /** DELETE /api/dishes/{id} (商家端) */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('MERCHANT')")
    public Result<Void> delete(@PathVariable Long id) {
        dishService.delete(id);
        return Result.ok("删除成功", null);
    }
}
