import Carousel from '../../components/Carousel';
import { ProjectHeader } from '../../components/ProjectPage';
import OpenTable from '../../assets/Engineer/Table/openTable.webp';
import ClosedTable from '../../assets/Engineer/Table/closedTable.webp';
import Blueprints from '../../assets/Engineer/Table/blueprints.webp';
import TableCAD from '../../assets/Engineer/Table/tableCAD.webp';
import TableMold from '../../assets/Engineer/Table/tableMold.webp';
import TableCrown from '../../assets/Engineer/Table/tableCrown.webp';

function Table() {
  const items = [
    { title: 'Open', subtitle: 'The legs fall out of the bottom, extend, and lock when the table is placed down on them.', image: OpenTable },
    { title: 'Closed', subtitle: '', image: ClosedTable },
    { title: 'Blueprint', subtitle: 'The original design idea, drawing inspiration from click pens.', image: Blueprints },
    { title: 'CAD', subtitle: 'This CAD demonstrates just how much of a pain it will be to fabricate all of these parts by any method other than casting.', image: TableCAD },
    { title: 'Mold', subtitle: 'The rounding mold had to be reinforced with wood because the residual heat from the acrylic softened the PVC enough to cause problems.', image: TableMold },
    { title: 'Part', subtitle: 'After bending, the teeth had to be filed back into shape. The twisting from the heat forming left the top surfaces at the wrong angles.', image: TableCrown },
  ];

  return (
    <>
      <ProjectHeader title="Folding Table" tagline="A folding table that requires minimal action to deploy and pack up." />
      <Carousel items={items} variant="stacked">
        <div className="project-prose">
          <h2>Goal</h2>
          <p>The target product of this project was to create a folding table that required minimal action to deploy and pack up.</p>
          <h2>Design</h2>
          <p>This mechanism relies on telescoping legs that fall out of the bottom, and then extend, but lock when the table is placed down on them. This mechanism is borrowed from click-pens.</p>
          <h2>Fabrication</h2>
          <p>The hardest part of this project was fabricating the parts of the telescoping mechanism. The process we ended up using involved cutting the basic profile in acrylic sheet,
            heat forming the parts to be round, and then filing them to final dimensions.</p>
          <h2>Reflections</h2>
          <p>Conceptually the main problem with the design is stability. A relatively small bump can cause the legs to retract.
            The fabrication process could have easily been replaced with casting for a mass produced version, which would solve most of the issues with the prototype.
            Overall an interesting concept, but few people care enough to save the few seconds required to manually unfold table legs.</p>
        </div>
      </Carousel>
    </>
  );
}

export default Table;
