package com.foodflow.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.math.BigDecimal;

/** 菜品创建/更新请求 */
@Data
public class DishDTO {
    @NotNull(message = "门店ID不能为空")
    private Long storeId;
    private Long categoryId;
    private String categoryName;
    @NotBlank(message = "菜品名称不能为空")
    private String name;
    private String description;
    private String image;
    @NotNull(message = "价格不能为空")
    private BigDecimal price;
    private BigDecimal originalPrice;
    private String status;
    private String tags;
    private Integer isPopular;
    private Integer isNew;
    private Integer sort;
}
