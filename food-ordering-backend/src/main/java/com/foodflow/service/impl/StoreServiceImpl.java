package com.foodflow.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.foodflow.common.BusinessException;
import com.foodflow.common.PageResult;
import com.foodflow.dto.StoreDTO;
import com.foodflow.entity.Store;
import com.foodflow.mapper.StoreMapper;
import com.foodflow.service.StoreService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class StoreServiceImpl implements StoreService {

    private final StoreMapper storeMapper;

    @Override
    public PageResult<Store> page(int pageNum, int pageSize, String keyword, String sort) {
        LambdaQueryWrapper<Store> wrapper = new LambdaQueryWrapper<>();
        if (keyword != null && !keyword.isEmpty()) {
            wrapper.like(Store::getName, keyword);
        }
        // 排序
        if ("rating".equals(sort)) {
            wrapper.orderByDesc(Store::getRating);
        } else if ("distance".equals(sort)) {
            wrapper.orderByAsc(Store::getDistance);
        } else if ("sales".equals(sort)) {
            wrapper.orderByDesc(Store::getMonthlySales);
        } else {
            wrapper.orderByDesc(Store::getRating);
        }

        Page<Store> mpPage = storeMapper.selectPage(new Page<>(pageNum, pageSize), wrapper);

        return PageResult.of(mpPage.getRecords(), mpPage.getCurrent(), mpPage.getSize(), mpPage.getTotal());
    }

    @Override
    public Store getById(Long id) {
        Store store = storeMapper.selectById(id);
        if (store == null) throw new BusinessException(404, "门店不存在");
        return store;
    }

    @Override
    public Store create(StoreDTO dto) {
        Store store = new Store();
        BeanUtils.copyProperties(dto, store);
        storeMapper.insert(store);
        return store;
    }

    @Override
    public Store update(Long id, StoreDTO dto) {
        Store store = getById(id);
        BeanUtils.copyProperties(dto, store, "id");
        storeMapper.updateById(store);
        return store;
    }

    @Override
    public void delete(Long id) {
        storeMapper.deleteById(id);
    }
}
