package com.foodflow.controller;

import com.foodflow.common.Result;
import com.foodflow.dto.PaymentDTO;
import com.foodflow.entity.Order;
import com.foodflow.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * 支付控制器
 * POST /api/payment/pay
 */
@RestController
@RequestMapping("/api/payment")
@RequiredArgsConstructor
public class PaymentController {

    private final OrderService orderService;

    /** POST /api/payment/pay */
    @PostMapping("/pay")
    public Result<Map<String, Boolean>> pay(@Valid @RequestBody PaymentDTO dto) {
        // 模拟支付延迟（实际应调用支付网关）
        try { Thread.sleep(800); } catch (InterruptedException ignored) {}

        Order order = orderService.pay(dto.getOrderId());
        return Result.ok("支付成功", Map.of("paid", true));
    }
}
