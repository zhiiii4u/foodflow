package com.foodflow.vo;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserVO {
    private Long id;
    private String username;
    private String phone;
    private String avatar;
    private String role;
    private String token;
    private String createdAt;
}
