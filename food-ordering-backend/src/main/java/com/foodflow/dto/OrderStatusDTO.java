package com.foodflow.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class OrderStatusDTO {
    @NotBlank(message = "状态不能为空")
    private String status;
}
