package com.foodflow.service;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.foodflow.common.PageResult;
import com.foodflow.dto.StoreDTO;
import com.foodflow.entity.Store;

public interface StoreService {
    PageResult<Store> page(int page, int pageSize, String keyword, String sort);
    Store getById(Long id);
    Store create(StoreDTO dto);
    Store update(Long id, StoreDTO dto);
    void delete(Long id);
}
