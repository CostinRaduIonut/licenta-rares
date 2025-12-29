import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 'products' })
export class Products {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'denumire_produs' })
  denumireProdus: string;

  @Column('decimal')
  pret: number;

  @Column({ type: 'text', nullable: true })
  descriere: string;
  @Column({ type: 'text', nullable: true })
  categorie: string;

  @Column({ type: 'text', nullable: true })
  ingrediente: string;

  @Column({ type: 'text', nullable: true })
  image: string;

  @Column({ type: 'boolean', nullable: true, default: true })
  stoc: boolean;
}
