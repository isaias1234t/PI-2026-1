package com.bac.repository;
import com.bac.entity.*;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository public interface ProductRepository extends MongoRepository<Product, String> {
    List<Product> findByNameContainingIgnoreCase(String name);
    List<Product> findBySupermarketId(String supermarketId);
    List<Product> findByCategoryId(String categoryId);
}
