const moveDeletedToBack = (arr: any[] = []): any[] => {
    const active = [];
    const deleted = [];
  
    for (const item of arr) {
      if (item.isDeleted) {
        deleted.push(item);
      } else {
        active.push(item);
      }
    }
  
    return active.concat(deleted);
};

export {
    moveDeletedToBack,
};