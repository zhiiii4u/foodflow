package com.foodflow.config;

import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

/**
 * Spring Security 配置
 * - JWT 无状态认证
 * - 角色权限控制
 * - CORS 放行
 */
@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            // 禁用 CSRF (前后端分离 + JWT)
            .csrf(AbstractHttpConfigurer::disable)
            // 无状态会话
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            // 请求授权
            .authorizeHttpRequests(auth -> auth
                // 公开接口
                .requestMatchers("/api/auth/login", "/api/auth/register").permitAll()
                // 用户端公开访问
                .requestMatchers(HttpMethod.GET,
                    "/api/stores/**",
                    "/api/dishes/**"
                ).permitAll()
                // 静态资源
                .requestMatchers("/uploads/**").permitAll()
                // 用户端需认证：下单 + 支付 + 查询自己的订单
                .requestMatchers(HttpMethod.POST, "/api/orders").authenticated()
                .requestMatchers(HttpMethod.GET, "/api/orders").authenticated()
                .requestMatchers("/api/payment/**").authenticated()
                // 商家端需要 MERCHANT 角色（写操作）
                .requestMatchers(HttpMethod.POST, "/api/stores/**").hasAnyRole("MERCHANT")
                .requestMatchers(HttpMethod.PUT, "/api/stores/**").hasAnyRole("MERCHANT")
                .requestMatchers(HttpMethod.DELETE, "/api/stores/**").hasAnyRole("MERCHANT")
                .requestMatchers(HttpMethod.POST, "/api/dishes/**").hasAnyRole("MERCHANT")
                .requestMatchers(HttpMethod.PUT, "/api/dishes/**").hasAnyRole("MERCHANT")
                .requestMatchers(HttpMethod.DELETE, "/api/dishes/**").hasAnyRole("MERCHANT")
                .requestMatchers(HttpMethod.PUT, "/api/orders/**").hasAnyRole("MERCHANT")
                .requestMatchers(HttpMethod.POST, "/api/orders/*/assign-rider").hasAnyRole("MERCHANT")
                .requestMatchers("/api/riders/**").hasAnyRole("MERCHANT")
                .requestMatchers("/api/dashboard/**").hasAnyRole("MERCHANT")
                // 其余接口需要认证
                .anyRequest().authenticated()
            )
            // JWT 过滤器
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
