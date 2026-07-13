

export interface AuthContextType { 
  user: any 
  token:string | null
  login: (
    email: string, 
    password: string) => Promise<void>
  logout: () => void;
  register:(
    name: string, 
    email: string, 
    password: string) => Promise<void>; 
  loading: any;
  }

  export interface User {
    id:string
    name:string
    email:string
    companyId:string
  }

  export interface companyData{
    name:string
    cnpj:string
    description:string
    avatar?:string
  }

  export interface addMemberData{
     email:string
    role:Role
  }

  export interface ItemData{
    id?:string
    name:string
    status:boolean
    variant:string
    codigo?:string
    unit:string
    category: ItemCategory
    stockActual?: number
    stock: {
      quantity:number
    }
}

export interface stocksItem{
   id:string
   name:string
    status:boolean
    variant:string
    codigo:string
    unit:string
    category: ItemCategory
    stockActual: number
}

export interface requestData{
approverId:string
companyId: string
createdAt: string
description: string
id: string
requester:{
  name:string
}
requestItems: RequestItem[]
company: LocationWork[]
rejectionReason:null
requesterId: string
status: string
}
export interface LocationWork{
  id:string
  name:string
  description:string
}
export interface RequestCreateDATA {
  description:string
  items:[{
  codigo:string
  quantity:number
  material:string
  description?:string
  unit:string
  }]
}
export interface updateMemberData{
    id:string
    role:Role
}

export interface RequestItem{
  quantity:number
  description:string
  item:{
    name:string
    unit:string
    codigo:string
    category: ItemCategory
    stockActual:number
  }
}

export type ModalItem={
  onClose: () => void;
  open: boolean;
  anyId: string;
}
export type ModalItemUp={
   onClose: () => void;
  open: boolean;
  item: ItemData;
}
export type RequestProps={
  onClose: () => void;
  open: boolean;
}
export type DetailsMaterialProps={
    material:requestData
    onClose:()=>void
    open:boolean
}
  export enum Role {
  ADMIN,
  APPROVER,
  STOCK,
  REQUESTER
}

export interface UseRequestParams {
  status?: string;
  period?: string;
  search?: string;
  startDate?: string;
  endDate?: string;
}
export enum ItemCategory {
  STRUCTURE ,
  BLOCK,
  HYDRAULIC,
  ELECTRICAL,
  FRAMES,
  COATING,
  COVERAGE,
  METAL,
  CERAMIC,
  EPI,
  FINISHING
}

export enum StockMovementSource {
  PURCHASE,
  REQUEST,
  TRANSFER,
  MANUAL
}

export enum StockMovementType {
  IN,
  OUT,
  ADJUSTMENT
}