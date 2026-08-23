"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const canEdit = (role) => {
    if (role == "admin" || "editor")
        return true;
    return false;
};
//# sourceMappingURL=canEdit.js.map