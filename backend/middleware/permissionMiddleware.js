// to find all the permissions of user and make a set of it

export const permissionMiddleware = (requiredPermission) => {
    return (req, res, next) => {
    if (req.user.isAdmin) return next();

    const userPermissions = new Set();
    req.user.roles.forEach((role) => {
        role.permissions.forEach((perm) => userPermissions.add(perm.name));
    });

    if (userPermissions.has(requiredPermission)) return next();
    
    return res.status(403).json({ message: "Access denied" });
  };
};