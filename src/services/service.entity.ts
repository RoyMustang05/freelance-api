import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Service {
  @ApiProperty({ description: 'ID autogenerado del servicio' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Título del servicio freelance', example: 'Diseño de logo profesional' })
  @Column()
  title: string;

  @ApiProperty({ description: 'Categoría del servicio', example: 'Diseño' })
  @Column()
  category: string;

  @ApiProperty({ description: 'Descripción detallada de lo que incluye el servicio' })
  @Column('text')
  description: string;

  @ApiProperty({ description: 'Precio estimado del servicio', example: 150 })
  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @ManyToOne(() => User, (user) => user.services, { eager: true })
  provider: User;
}
