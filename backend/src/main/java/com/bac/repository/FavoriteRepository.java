package com.bac.repository;
import com.bac.entity.*;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository public interface FavoriteRepository extends MongoRepository<Favorite, String> {
    List<Favorite> findByUserIdAndType(String userId, String type);
    Optional<Favorite> findByUserIdAndTargetIdAndType(String userId, String targetId, String type);
}