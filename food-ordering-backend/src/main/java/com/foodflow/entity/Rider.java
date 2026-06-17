package com.foodflow.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@TableName("rider")
public class Rider {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String name;
    private String phone;
    private String avatar;
    private String status;
    private Integer currentOrders;
    private BigDecimal rating;
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;
    @TableLogic
    private Integer deleted;
}
