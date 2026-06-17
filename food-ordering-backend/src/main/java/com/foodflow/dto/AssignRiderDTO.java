package com.foodflow.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AssignRiderDTO {
    @NotNull(message = "配送员ID不能为空")
    private Long riderId;
}
