package com.foodflow.controller;

import com.foodflow.common.Result;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Map;
import java.util.UUID;

/**
 * 文件上传控制器
 * POST /api/upload/image
 */
@Slf4j
@RestController
@RequestMapping("/api/upload")
public class FileController {

    @Value("${app.upload-path:./uploads/}")
    private String uploadPath;

    /** POST /api/upload/image */
    @PostMapping("/image")
    public Result<Map<String, String>> uploadImage(@RequestParam("file") MultipartFile file) {
        if (file.isEmpty()) {
            return Result.fail(400, "文件为空");
        }

        // 校验文件类型
        String originalName = file.getOriginalFilename();
        String ext = "";
        if (originalName != null && originalName.contains(".")) {
            ext = originalName.substring(originalName.lastIndexOf("."));
        }

        // 生成唯一文件名
        String fileName = UUID.randomUUID().toString() + ext;

        try {
            Path dir = Paths.get(uploadPath);
            if (!Files.exists(dir)) {
                Files.createDirectories(dir);
            }

            File dest = new File(dir.toFile(), fileName);
            file.transferTo(dest);

            String url = "/uploads/" + fileName;
            log.info("文件上传成功: {}", url);

            return Result.ok("上传成功", Map.of("url", url));
        } catch (IOException e) {
            log.error("文件上传失败", e);
            return Result.fail("文件上传失败");
        }
    }
}
