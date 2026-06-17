package com.foodflow.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.foodflow.entity.Dish;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface DishMapper extends BaseMapper<Dish> {

    /** 统计菜品总数（未删除） */
    @Select("SELECT COUNT(*) FROM dish WHERE deleted = 0")
    long countTotal();
}
