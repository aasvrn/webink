# 1. Get all the blogs created by user with id 17.
mongosh << 'EOF'
use blogmanagementDB
db.blogs.find({ "user.userId": 17 })
EOF

# 2. Update User ratings for user with id 10 to 5.
mongosh << 'EOF'
use blogmanagementDB
db.blogs.updateMany({ "user.userId": 10 }, { $set: { "user.userRatings": 5 } })
EOF

# 3. Remove all the documents created by user 80, since he has deleted his account.
mongosh << 'EOF'
use blogmanagementDB
db.blogs.deleteMany({ "user.userId": 80 })
EOF

# 4. Add a new column to all the documents for status as "ACTIVE" as default value for all.
mongosh << 'EOF'
use blogmanagementDB
db.blogs.updateMany({}, { $set: { status: "ACTIVE" } })
EOF

# 5. Get all users with rating above and equal to 4.
mongosh << 'EOF'
use blogmanagementDB
db.blogs.find({ "user.userRatings": { $gte: 4 } })
EOF

# 6. Get all users with rating lesser to 4.
mongosh << 'EOF'
use blogmanagementDB
db.blogs.find({ "user.userRatings": { $lt: 4 } })
EOF

# 7. Update users with ratings more than 4 with tags as new field and value array of ["master", "created", "blogs"]
mongosh << 'EOF'
use blogmanagementDB
db.blogs.updateMany({ "user.userRatings": { $gt: 4 } }, { $set: { "user.tags": ["master", "created", "blogs"] } })
EOF

# 8. Find users have tags value "created" and "blogs"
mongosh << 'EOF'
use blogmanagementDB
db.blogs.find({ "user.tags": { $all: ["created", "blogs"] } })
EOF
