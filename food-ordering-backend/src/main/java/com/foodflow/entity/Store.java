package com.foodflow.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@TableName("store")
public class Store {
    @TableId(type = IdType.AUTO)
    private Long id;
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
    private Integer monthlySales;
    private String tags;
    private String categories;
    private Long userId;
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;
    @TableLogic
    private Integer deleted;
}
