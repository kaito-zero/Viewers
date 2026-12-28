import DICOMSRDisplayTool from './DICOMSRDisplayTool';

// The tool only needs a base class to load: the text lines are built without
// the cornerstone rendering stack, which does not load under jsdom.
jest.mock('@cornerstonejs/core', () => ({}));
jest.mock('@cornerstonejs/tools', () => ({ AnnotationTool: class {} }));
jest.mock('@cornerstonejs/adapters', () => ({
  adaptersSR: { Cornerstone3D: { CodeScheme: {} } },
}));

describe('DICOMSRDisplayTool text box lines', () => {
  const getTextBoxLines = (labels: { label: string; value: string }[]) =>
    new DICOMSRDisplayTool()._getTextBoxLinesFromLabels(labels);

  it('shows one colon after the L and W of a Bidirectional', () => {
    const lines = getTextBoxLines([
      { label: 'Long Axis', value: '57.47 mm' },
      { label: 'Short Axis', value: '38.31 mm' },
    ]);

    expect(lines).toEqual(['L: 57.47 mm', 'W: 38.31 mm']);
  });

  it('shows one colon after the shorthand of an area', () => {
    expect(getTextBoxLines([{ label: 'AREA', value: '314.16 mm2' }])).toEqual(['Area: 314.16 mm2']);
  });

  it('shows the value alone when the shorthand of the label is empty', () => {
    const lines = getTextBoxLines([
      { label: 'Length', value: '57.47 mm' },
      { label: 'CORNERSTONEFREETEXT', value: 'Lesion' },
    ]);

    expect(lines).toEqual(['57.47 mm', 'Lesion']);
  });

  it('keeps the label of a value that has no shorthand', () => {
    const lines = getTextBoxLines([
      { label: 'Area', value: '314.16 mm2' },
      { label: 'Radius', value: '10.00 mm' },
    ]);

    expect(lines).toEqual(['Area: 314.16 mm2', 'Radius: 10.00 mm']);
  });
});
