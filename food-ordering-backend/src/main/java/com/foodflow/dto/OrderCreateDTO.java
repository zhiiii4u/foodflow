package com.foodflow.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

/**
 * 创建订单请求
 * POST /api/orders
 */
@Data
public class OrderCreateDTO {
    @NotNull(message = "门店ID不能为空")
    private Long storeId;

    @NotEmpty(message = "订单商品不能为空")
    private List<OrderItemDTO> items;

    @NotBlank(message = "配送地址不能为空")
    private String deliveryAddress;

    @NotBlank(message = "联系电话不能为空")
    private String contactPhone;

    private String note;

    @Data
    public static class OrderItemDTO {
        @NotNull private Long dishId;
        @NotNull private Integer quantity;
    }
}
