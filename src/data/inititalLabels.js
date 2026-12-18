export const LABELS = [
  { id: 'l1', name: 'Background', type: 'Images', used: '12' },
  { id: 'l2', name: 'Icon', type: 'Images', used: '34' },
  { id: 'l3', name: 'Popular', type: 'Games', used: '07' },
  { id: 'l4', name: 'Featured', type: 'Games', used: '04' },
  { id: 'l5', name: 'New release', type: 'Games', used: '09' },
  { id: 'l6', name: 'Promo', type: 'Games', used: '03' },
];

export const LABEL_INFO = {
  l1: { labelId: 'LBL-001', description: 'Used to mark background images. Backgrounds are shown behind game covers and lobby banners.' },
  l2: { labelId: 'LBL-002', description: 'Small pictograms for interface elements. Icons are rendered at fixed sizes and must keep transparent background.' },
  l3: { labelId: 'LBL-003', description: 'Marks games that perform best in the workspace. Popular games get priority placement in the lobby.' },
  l4: { labelId: 'LBL-004', description: 'Featured games are highlighted on the main page of every brand lobby for the selected period.' },
  l5: { labelId: 'LBL-005', description: 'Newly released games. The label is removed automatically 30 days after the release date.' },
  l6: { labelId: 'LBL-006', description: 'Games running an active promotional campaign. Promo games are shown with a special banner overlay.' },
};

export function buildDefaultLabels() {
  return LABELS.map((l) => ({
    ...l,
    labelId: LABEL_INFO[l.id]?.labelId || '—',
    description: LABEL_INFO[l.id]?.description || '',
  }));
}
