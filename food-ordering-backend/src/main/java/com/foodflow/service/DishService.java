package com.foodflow.service;

import com.foodflow.common.PageResult;
import com.foodflow.dto.DishDTO;
import com.foodflow.entity.Dish;

public interface DishService {
    PageResult<Dish> page(Long storeId, Long categoryId, int page, int pageSize, String keyword);
    Dish getById(Long id);
    Dish create(DishDTO dto);
    Dish update(Long id, DishDTO dto);
    void delete(Long id);
}
