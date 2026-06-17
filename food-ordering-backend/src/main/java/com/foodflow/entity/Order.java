package com.foodflow.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.math.BigDecimal;
import java.util.List;
import java.time.LocalDateTime;

@Data
@TableName("`order`")
public class Order {
    @TableId(type = IdType.ASSIGN_ID)
    private Long id;
    private Long userId;
    private Long storeId;
    private String storeName;
    private BigDecimal totalAmount;
    private BigDecimal deliveryFee;
    private BigDecimal discount;
    private BigDecimal finalAmount;
    private String status;
    private String paymentStatus;
    private String deliveryAddress;
    private String contactPhone;
    private String note;
    private Long riderId;
    private String riderName;
    private String riderPhone;
    private LocalDateTime paidAt;

    @TableField(exist = false)
    private List<OrderItem> items;
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;
    @TableLogic
    private Integer deleted;
}
