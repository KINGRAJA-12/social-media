package com.example.skr.socialMedia.repositories;

import com.example.skr.socialMedia.models.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message,Integer> {
    @Query("SELECT M FROM Message M WHERE M.senderId.id=:senderId and M.receiverId.id=:receiverId or M.senderId.id=:receiverId and M.receiverId.id=:senderId ORDER BY M.id")
    List<Message> findBySenderIdAndReceiverId(int senderId, int receiverId);
}
