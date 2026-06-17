package com.foodflow.service;

import com.foodflow.dto.LoginDTO;
import com.foodflow.dto.RegisterDTO;
import com.foodflow.vo.LoginVO;

public interface AuthService {
    /** 登录 */
    LoginVO login(LoginDTO dto);

    /** 注册 */
    LoginVO register(RegisterDTO dto);
}
