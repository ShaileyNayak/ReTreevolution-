/**
 * Stub interface for EpiCollect5 Integration
 */

export const fetchFieldReports = async (projectId) => {
  console.log(`[EpiCollect Stub] Fetching reports for project ${projectId}`);
  // In a real implementation, this would fetch from EpiCollect5 API
  return {
    success: true,
    count: 2,
    reports: [
      { id: '1', location: { lat: 10, lng: 20 }, image: 'url1' },
      { id: '2', location: { lat: 11, lng: 21 }, image: 'url2' }
    ]
  };
};

export const syncData = async () => {
  console.log(`[EpiCollect Stub] Starting sync process...`);
  return {
    success: true,
    syncedRecords: 5
  };
};
