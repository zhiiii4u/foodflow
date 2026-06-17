package com.foodflow.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.math.BigDecimal;

/** 门店创建/更新请求 */
@Data
public class StoreDTO {
    @NotBlank(message = "门店名称不能为空")
    private String name;
    private String description;
    private String coverImage;
    private String logo;
    private BigDecimal rating;
    private Integer distance;
    private String deliveryTime;
    private BigDecimal minOrder;
    private BigDecimal deliveryFee;
    private String address;
    private String phone;
    private String status;
    private String tags;
    private String categories;
}
