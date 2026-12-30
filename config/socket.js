const socketIO = require('socket.io');

const activeUsers = new Map(); // Keep track of userId -> socketId

function initializeSocket(server) {
    const io = socketIO(server);

    io.on('connection', (socket) => {
        // Only log in development mode
        if (process.env.NODE_ENV === 'development') {
            console.log(`New client connected: ${socket.id}`);
        }

        // The user comes from the session, never from what the browser sends
        socket.on('authenticate', () => {
            const userId = socket.request.session?.brukerId;
            if (!userId) return;
            const userIdStr = String(userId); // Use consistent type for map key
            socket.userId = userId;
            activeUsers.set(userIdStr, socket.id);
            
            // Join user to their own room for direct messaging
            socket.join(userIdStr);
            socket.authenticated = true;
            
            // Maybe emit user status here if needed
            io.emit('userStatus', { userId: userIdStr, status: 'online' });

             // Send existing notifications upon connection/auth? (Optional)
        });

        // Handle user disconnection
        socket.on('disconnect', () => {
            let disconnectedUserId = null;
            // Find which user disconnected
            for (const [userIdStr, socketId] of activeUsers.entries()) {
                if (socketId === socket.id) {
                    disconnectedUserId = userIdStr;
                    break;
                }
            }
            if (disconnectedUserId) {
                activeUsers.delete(disconnectedUserId);
                // Maybe emit user status offline
                 io.emit('userStatus', { userId: disconnectedUserId, status: 'offline' });
            }
        });

        // Handle typing status
        socket.on('typing', (data) => {
            if (!socket.userId || !data?.receiverId) return;
            // Emit to receiver's room
            io.to(String(data.receiverId)).emit('userTyping', {
                senderId: socket.userId,
                senderName: data.senderName,
                productdID: data.productdID,
                isTyping: data.isTyping
            });
        });

        // Handle read receipts
        socket.on('messageRead', (data) => {
            if (!socket.userId || !data?.senderId) return;
            // Emit to sender's room
            io.to(String(data.senderId)).emit('messageReadReceipt', {
                messageId: data.messageId,
                readerId: socket.userId
            });
        });

    });

    return io;
}

// Export the map or a function to access it
function getActiveUsersMap() {
    return activeUsers;
}

module.exports = { initializeSocket, getActiveUsersMap }; // Export the function