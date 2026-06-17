package com.foodflow.controller;

import com.foodflow.common.PageResult;
import com.foodflow.common.Result;
import com.foodflow.dto.AssignRiderDTO;
import com.foodflow.dto.OrderCreateDTO;
import com.foodflow.dto.OrderStatusDTO;
import com.foodflow.entity.Order;
import com.foodflow.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

/**
 * 订单控制器
 * POST /api/orders               - 用户下单
 * GET  /api/orders               - 订单列表
 * PUT  /api/orders/{id}/status   - 商家修改状态
 * POST /api/orders/{id}/assign-rider - 分配配送员
 */
@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    /** POST /api/orders (用户下单) */
    @PostMapping
    public Result<Order> create(@Valid @RequestBody OrderCreateDTO dto, Authentication auth) {
        Long userId = (Long) auth.getPrincipal();
        return Result.ok("下单成功", orderService.create(dto, userId));
    }

    /** GET /api/orders?status=&page=1&pageSize=10 */
    @GetMapping
    public Result<PageResult<Order>> list(
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @RequestParam(defaultValue = "customer") String role) {
        return Result.ok(orderService.page(status, page, pageSize, role));
    }

    /** PUT /api/orders/{id}/status */
    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('MERCHANT')")
    public Result<Order> updateStatus(@PathVariable Long id, @Valid @RequestBody OrderStatusDTO dto) {
        return Result.ok("状态更新成功", orderService.updateStatus(id, dto.getStatus()));
    }

    /** POST /api/orders/{id}/assign-rider */
    @PostMapping("/{id}/assign-rider")
    @PreAuthorize("hasRole('MERCHANT')")
    public Result<Void> assignRider(@PathVariable Long id, @Valid @RequestBody AssignRiderDTO dto) {
        orderService.assignRider(id, dto.getRiderId());
        return Result.ok("分配成功", null);
    }
}
