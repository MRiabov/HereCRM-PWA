export const formatPipelineStage = (stage) => {
    if (!stage) return '';
    return stage
        .toLowerCase()
        .replace(/_/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
};
