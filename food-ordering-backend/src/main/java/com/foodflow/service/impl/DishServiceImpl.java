package com.foodflow.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.foodflow.common.BusinessException;
import com.foodflow.common.PageResult;
import com.foodflow.dto.DishDTO;
import com.foodflow.entity.Dish;
import com.foodflow.mapper.DishMapper;
import com.foodflow.service.DishService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DishServiceImpl implements DishService {

    private final DishMapper dishMapper;

    @Override
    public PageResult<Dish> page(Long storeId, Long categoryId, int pageNum, int pageSize, String keyword) {
        LambdaQueryWrapper<Dish> wrapper = new LambdaQueryWrapper<>();
        if (storeId != null) wrapper.eq(Dish::getStoreId, storeId);
        if (categoryId != null) wrapper.eq(Dish::getCategoryId, categoryId);
        if (keyword != null && !keyword.isEmpty()) wrapper.like(Dish::getName, keyword);
        wrapper.orderByDesc(Dish::getSales);

        Page<Dish> mpPage = dishMapper.selectPage(new Page<>(pageNum, pageSize), wrapper);
        return PageResult.of(mpPage.getRecords(), mpPage.getCurrent(), mpPage.getSize(), mpPage.getTotal());
    }

    @Override
    public Dish getById(Long id) {
        Dish dish = dishMapper.selectById(id);
        if (dish == null) throw new BusinessException(404, "菜品不存在");
        return dish;
    }

    @Override
    public Dish create(DishDTO dto) {
        Dish dish = new Dish();
        BeanUtils.copyProperties(dto, dish);
        dishMapper.insert(dish);
        return dish;
    }

    @Override
    public Dish update(Long id, DishDTO dto) {
        Dish dish = getById(id);
        BeanUtils.copyProperties(dto, dish, "id");
        dishMapper.updateById(dish);
        return dish;
    }

    @Override
    public void delete(Long id) {
        dishMapper.deleteById(id);
    }
}
