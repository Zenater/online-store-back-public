
/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export class FindDevicesInput {
    brandId?: Nullable<number>;
    typeId?: Nullable<number>;
    page?: Nullable<number>;
    limit?: Nullable<number>;
    search?: Nullable<string>;
    sort?: Nullable<string>;
}

export class Brand {
    id?: Nullable<number>;
    name?: Nullable<string>;
}

export class Image {
    id?: Nullable<number>;
    original?: Nullable<string>;
    webp?: Nullable<string>;
    imageTitle?: Nullable<string>;
    imageAlt?: Nullable<string>;
}

export class Type {
    id?: Nullable<number>;
    name?: Nullable<string>;
}

export class Device {
    id?: Nullable<number>;
    name?: Nullable<string>;
    price?: Nullable<number>;
    rating?: Nullable<number>;
    brand?: Nullable<Brand>;
    type?: Nullable<Type>;
    images?: Nullable<Nullable<Image>[]>;
}

export class DeviceList {
    count?: Nullable<number>;
    page?: Nullable<number>;
    limit?: Nullable<number>;
    results?: Nullable<Nullable<Device>[]>;
}

export abstract class IQuery {
    abstract devices(input?: Nullable<FindDevicesInput>): Nullable<DeviceList> | Promise<Nullable<DeviceList>>;
}

type Nullable<T> = T | null;
