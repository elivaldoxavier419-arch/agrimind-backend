import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model Leitura
 *
 */
export type LeituraModel = runtime.Types.Result.DefaultSelection<Prisma.$LeituraPayload>;
export type AggregateLeitura = {
    _count: LeituraCountAggregateOutputType | null;
    _avg: LeituraAvgAggregateOutputType | null;
    _sum: LeituraSumAggregateOutputType | null;
    _min: LeituraMinAggregateOutputType | null;
    _max: LeituraMaxAggregateOutputType | null;
};
export type LeituraAvgAggregateOutputType = {
    id: number | null;
    temperatura: number | null;
    umidadeAr: number | null;
    qualidadeAr: number | null;
    umidadeSolo: number | null;
};
export type LeituraSumAggregateOutputType = {
    id: number | null;
    temperatura: number | null;
    umidadeAr: number | null;
    qualidadeAr: number | null;
    umidadeSolo: number | null;
};
export type LeituraMinAggregateOutputType = {
    id: number | null;
    temperatura: number | null;
    umidadeAr: number | null;
    qualidadeAr: number | null;
    umidadeSolo: number | null;
    ventilador: boolean | null;
    bomba: boolean | null;
    createdAt: Date | null;
};
export type LeituraMaxAggregateOutputType = {
    id: number | null;
    temperatura: number | null;
    umidadeAr: number | null;
    qualidadeAr: number | null;
    umidadeSolo: number | null;
    ventilador: boolean | null;
    bomba: boolean | null;
    createdAt: Date | null;
};
export type LeituraCountAggregateOutputType = {
    id: number;
    temperatura: number;
    umidadeAr: number;
    qualidadeAr: number;
    umidadeSolo: number;
    ventilador: number;
    bomba: number;
    createdAt: number;
    _all: number;
};
export type LeituraAvgAggregateInputType = {
    id?: true;
    temperatura?: true;
    umidadeAr?: true;
    qualidadeAr?: true;
    umidadeSolo?: true;
};
export type LeituraSumAggregateInputType = {
    id?: true;
    temperatura?: true;
    umidadeAr?: true;
    qualidadeAr?: true;
    umidadeSolo?: true;
};
export type LeituraMinAggregateInputType = {
    id?: true;
    temperatura?: true;
    umidadeAr?: true;
    qualidadeAr?: true;
    umidadeSolo?: true;
    ventilador?: true;
    bomba?: true;
    createdAt?: true;
};
export type LeituraMaxAggregateInputType = {
    id?: true;
    temperatura?: true;
    umidadeAr?: true;
    qualidadeAr?: true;
    umidadeSolo?: true;
    ventilador?: true;
    bomba?: true;
    createdAt?: true;
};
export type LeituraCountAggregateInputType = {
    id?: true;
    temperatura?: true;
    umidadeAr?: true;
    qualidadeAr?: true;
    umidadeSolo?: true;
    ventilador?: true;
    bomba?: true;
    createdAt?: true;
    _all?: true;
};
export type LeituraAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Leitura to aggregate.
     */
    where?: Prisma.LeituraWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Leituras to fetch.
     */
    orderBy?: Prisma.LeituraOrderByWithRelationInput | Prisma.LeituraOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.LeituraWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Leituras from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Leituras.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Leituras
    **/
    _count?: true | LeituraCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: LeituraAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: LeituraSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: LeituraMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: LeituraMaxAggregateInputType;
};
export type GetLeituraAggregateType<T extends LeituraAggregateArgs> = {
    [P in keyof T & keyof AggregateLeitura]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLeitura[P]> : Prisma.GetScalarType<T[P], AggregateLeitura[P]>;
};
export type LeituraGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeituraWhereInput;
    orderBy?: Prisma.LeituraOrderByWithAggregationInput | Prisma.LeituraOrderByWithAggregationInput[];
    by: Prisma.LeituraScalarFieldEnum[] | Prisma.LeituraScalarFieldEnum;
    having?: Prisma.LeituraScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LeituraCountAggregateInputType | true;
    _avg?: LeituraAvgAggregateInputType;
    _sum?: LeituraSumAggregateInputType;
    _min?: LeituraMinAggregateInputType;
    _max?: LeituraMaxAggregateInputType;
};
export type LeituraGroupByOutputType = {
    id: number;
    temperatura: number;
    umidadeAr: number;
    qualidadeAr: number;
    umidadeSolo: number;
    ventilador: boolean;
    bomba: boolean;
    createdAt: Date;
    _count: LeituraCountAggregateOutputType | null;
    _avg: LeituraAvgAggregateOutputType | null;
    _sum: LeituraSumAggregateOutputType | null;
    _min: LeituraMinAggregateOutputType | null;
    _max: LeituraMaxAggregateOutputType | null;
};
export type GetLeituraGroupByPayload<T extends LeituraGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LeituraGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LeituraGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LeituraGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LeituraGroupByOutputType[P]>;
}>>;
export type LeituraWhereInput = {
    AND?: Prisma.LeituraWhereInput | Prisma.LeituraWhereInput[];
    OR?: Prisma.LeituraWhereInput[];
    NOT?: Prisma.LeituraWhereInput | Prisma.LeituraWhereInput[];
    id?: Prisma.IntFilter<"Leitura"> | number;
    temperatura?: Prisma.FloatFilter<"Leitura"> | number;
    umidadeAr?: Prisma.FloatFilter<"Leitura"> | number;
    qualidadeAr?: Prisma.FloatFilter<"Leitura"> | number;
    umidadeSolo?: Prisma.FloatFilter<"Leitura"> | number;
    ventilador?: Prisma.BoolFilter<"Leitura"> | boolean;
    bomba?: Prisma.BoolFilter<"Leitura"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Leitura"> | Date | string;
};
export type LeituraOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    temperatura?: Prisma.SortOrder;
    umidadeAr?: Prisma.SortOrder;
    qualidadeAr?: Prisma.SortOrder;
    umidadeSolo?: Prisma.SortOrder;
    ventilador?: Prisma.SortOrder;
    bomba?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type LeituraWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.LeituraWhereInput | Prisma.LeituraWhereInput[];
    OR?: Prisma.LeituraWhereInput[];
    NOT?: Prisma.LeituraWhereInput | Prisma.LeituraWhereInput[];
    temperatura?: Prisma.FloatFilter<"Leitura"> | number;
    umidadeAr?: Prisma.FloatFilter<"Leitura"> | number;
    qualidadeAr?: Prisma.FloatFilter<"Leitura"> | number;
    umidadeSolo?: Prisma.FloatFilter<"Leitura"> | number;
    ventilador?: Prisma.BoolFilter<"Leitura"> | boolean;
    bomba?: Prisma.BoolFilter<"Leitura"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Leitura"> | Date | string;
}, "id">;
export type LeituraOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    temperatura?: Prisma.SortOrder;
    umidadeAr?: Prisma.SortOrder;
    qualidadeAr?: Prisma.SortOrder;
    umidadeSolo?: Prisma.SortOrder;
    ventilador?: Prisma.SortOrder;
    bomba?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.LeituraCountOrderByAggregateInput;
    _avg?: Prisma.LeituraAvgOrderByAggregateInput;
    _max?: Prisma.LeituraMaxOrderByAggregateInput;
    _min?: Prisma.LeituraMinOrderByAggregateInput;
    _sum?: Prisma.LeituraSumOrderByAggregateInput;
};
export type LeituraScalarWhereWithAggregatesInput = {
    AND?: Prisma.LeituraScalarWhereWithAggregatesInput | Prisma.LeituraScalarWhereWithAggregatesInput[];
    OR?: Prisma.LeituraScalarWhereWithAggregatesInput[];
    NOT?: Prisma.LeituraScalarWhereWithAggregatesInput | Prisma.LeituraScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Leitura"> | number;
    temperatura?: Prisma.FloatWithAggregatesFilter<"Leitura"> | number;
    umidadeAr?: Prisma.FloatWithAggregatesFilter<"Leitura"> | number;
    qualidadeAr?: Prisma.FloatWithAggregatesFilter<"Leitura"> | number;
    umidadeSolo?: Prisma.FloatWithAggregatesFilter<"Leitura"> | number;
    ventilador?: Prisma.BoolWithAggregatesFilter<"Leitura"> | boolean;
    bomba?: Prisma.BoolWithAggregatesFilter<"Leitura"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Leitura"> | Date | string;
};
export type LeituraCreateInput = {
    temperatura: number;
    umidadeAr: number;
    qualidadeAr: number;
    umidadeSolo: number;
    ventilador: boolean;
    bomba: boolean;
    createdAt?: Date | string;
};
export type LeituraUncheckedCreateInput = {
    id?: number;
    temperatura: number;
    umidadeAr: number;
    qualidadeAr: number;
    umidadeSolo: number;
    ventilador: boolean;
    bomba: boolean;
    createdAt?: Date | string;
};
export type LeituraUpdateInput = {
    temperatura?: Prisma.FloatFieldUpdateOperationsInput | number;
    umidadeAr?: Prisma.FloatFieldUpdateOperationsInput | number;
    qualidadeAr?: Prisma.FloatFieldUpdateOperationsInput | number;
    umidadeSolo?: Prisma.FloatFieldUpdateOperationsInput | number;
    ventilador?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    bomba?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeituraUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    temperatura?: Prisma.FloatFieldUpdateOperationsInput | number;
    umidadeAr?: Prisma.FloatFieldUpdateOperationsInput | number;
    qualidadeAr?: Prisma.FloatFieldUpdateOperationsInput | number;
    umidadeSolo?: Prisma.FloatFieldUpdateOperationsInput | number;
    ventilador?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    bomba?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeituraCreateManyInput = {
    id?: number;
    temperatura: number;
    umidadeAr: number;
    qualidadeAr: number;
    umidadeSolo: number;
    ventilador: boolean;
    bomba: boolean;
    createdAt?: Date | string;
};
export type LeituraUpdateManyMutationInput = {
    temperatura?: Prisma.FloatFieldUpdateOperationsInput | number;
    umidadeAr?: Prisma.FloatFieldUpdateOperationsInput | number;
    qualidadeAr?: Prisma.FloatFieldUpdateOperationsInput | number;
    umidadeSolo?: Prisma.FloatFieldUpdateOperationsInput | number;
    ventilador?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    bomba?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeituraUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    temperatura?: Prisma.FloatFieldUpdateOperationsInput | number;
    umidadeAr?: Prisma.FloatFieldUpdateOperationsInput | number;
    qualidadeAr?: Prisma.FloatFieldUpdateOperationsInput | number;
    umidadeSolo?: Prisma.FloatFieldUpdateOperationsInput | number;
    ventilador?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    bomba?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeituraCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    temperatura?: Prisma.SortOrder;
    umidadeAr?: Prisma.SortOrder;
    qualidadeAr?: Prisma.SortOrder;
    umidadeSolo?: Prisma.SortOrder;
    ventilador?: Prisma.SortOrder;
    bomba?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type LeituraAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    temperatura?: Prisma.SortOrder;
    umidadeAr?: Prisma.SortOrder;
    qualidadeAr?: Prisma.SortOrder;
    umidadeSolo?: Prisma.SortOrder;
};
export type LeituraMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    temperatura?: Prisma.SortOrder;
    umidadeAr?: Prisma.SortOrder;
    qualidadeAr?: Prisma.SortOrder;
    umidadeSolo?: Prisma.SortOrder;
    ventilador?: Prisma.SortOrder;
    bomba?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type LeituraMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    temperatura?: Prisma.SortOrder;
    umidadeAr?: Prisma.SortOrder;
    qualidadeAr?: Prisma.SortOrder;
    umidadeSolo?: Prisma.SortOrder;
    ventilador?: Prisma.SortOrder;
    bomba?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type LeituraSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    temperatura?: Prisma.SortOrder;
    umidadeAr?: Prisma.SortOrder;
    qualidadeAr?: Prisma.SortOrder;
    umidadeSolo?: Prisma.SortOrder;
};
export type FloatFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type LeituraSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    temperatura?: boolean;
    umidadeAr?: boolean;
    qualidadeAr?: boolean;
    umidadeSolo?: boolean;
    ventilador?: boolean;
    bomba?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["leitura"]>;
export type LeituraSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    temperatura?: boolean;
    umidadeAr?: boolean;
    qualidadeAr?: boolean;
    umidadeSolo?: boolean;
    ventilador?: boolean;
    bomba?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["leitura"]>;
export type LeituraSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    temperatura?: boolean;
    umidadeAr?: boolean;
    qualidadeAr?: boolean;
    umidadeSolo?: boolean;
    ventilador?: boolean;
    bomba?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["leitura"]>;
export type LeituraSelectScalar = {
    id?: boolean;
    temperatura?: boolean;
    umidadeAr?: boolean;
    qualidadeAr?: boolean;
    umidadeSolo?: boolean;
    ventilador?: boolean;
    bomba?: boolean;
    createdAt?: boolean;
};
export type LeituraOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "temperatura" | "umidadeAr" | "qualidadeAr" | "umidadeSolo" | "ventilador" | "bomba" | "createdAt", ExtArgs["result"]["leitura"]>;
export type $LeituraPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Leitura";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        temperatura: number;
        umidadeAr: number;
        qualidadeAr: number;
        umidadeSolo: number;
        ventilador: boolean;
        bomba: boolean;
        createdAt: Date;
    }, ExtArgs["result"]["leitura"]>;
    composites: {};
};
export type LeituraGetPayload<S extends boolean | null | undefined | LeituraDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$LeituraPayload, S>;
export type LeituraCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<LeituraFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LeituraCountAggregateInputType | true;
};
export interface LeituraDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Leitura'];
        meta: {
            name: 'Leitura';
        };
    };
    /**
     * Find zero or one Leitura that matches the filter.
     * @param {LeituraFindUniqueArgs} args - Arguments to find a Leitura
     * @example
     * // Get one Leitura
     * const leitura = await prisma.leitura.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LeituraFindUniqueArgs>(args: Prisma.SelectSubset<T, LeituraFindUniqueArgs<ExtArgs>>): Prisma.Prisma__LeituraClient<runtime.Types.Result.GetResult<Prisma.$LeituraPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Leitura that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LeituraFindUniqueOrThrowArgs} args - Arguments to find a Leitura
     * @example
     * // Get one Leitura
     * const leitura = await prisma.leitura.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LeituraFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, LeituraFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__LeituraClient<runtime.Types.Result.GetResult<Prisma.$LeituraPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Leitura that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeituraFindFirstArgs} args - Arguments to find a Leitura
     * @example
     * // Get one Leitura
     * const leitura = await prisma.leitura.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LeituraFindFirstArgs>(args?: Prisma.SelectSubset<T, LeituraFindFirstArgs<ExtArgs>>): Prisma.Prisma__LeituraClient<runtime.Types.Result.GetResult<Prisma.$LeituraPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Leitura that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeituraFindFirstOrThrowArgs} args - Arguments to find a Leitura
     * @example
     * // Get one Leitura
     * const leitura = await prisma.leitura.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LeituraFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, LeituraFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__LeituraClient<runtime.Types.Result.GetResult<Prisma.$LeituraPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Leituras that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeituraFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Leituras
     * const leituras = await prisma.leitura.findMany()
     *
     * // Get first 10 Leituras
     * const leituras = await prisma.leitura.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const leituraWithIdOnly = await prisma.leitura.findMany({ select: { id: true } })
     *
     */
    findMany<T extends LeituraFindManyArgs>(args?: Prisma.SelectSubset<T, LeituraFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeituraPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Leitura.
     * @param {LeituraCreateArgs} args - Arguments to create a Leitura.
     * @example
     * // Create one Leitura
     * const Leitura = await prisma.leitura.create({
     *   data: {
     *     // ... data to create a Leitura
     *   }
     * })
     *
     */
    create<T extends LeituraCreateArgs>(args: Prisma.SelectSubset<T, LeituraCreateArgs<ExtArgs>>): Prisma.Prisma__LeituraClient<runtime.Types.Result.GetResult<Prisma.$LeituraPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Leituras.
     * @param {LeituraCreateManyArgs} args - Arguments to create many Leituras.
     * @example
     * // Create many Leituras
     * const leitura = await prisma.leitura.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends LeituraCreateManyArgs>(args?: Prisma.SelectSubset<T, LeituraCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Leituras and returns the data saved in the database.
     * @param {LeituraCreateManyAndReturnArgs} args - Arguments to create many Leituras.
     * @example
     * // Create many Leituras
     * const leitura = await prisma.leitura.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Leituras and only return the `id`
     * const leituraWithIdOnly = await prisma.leitura.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends LeituraCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, LeituraCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeituraPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Leitura.
     * @param {LeituraDeleteArgs} args - Arguments to delete one Leitura.
     * @example
     * // Delete one Leitura
     * const Leitura = await prisma.leitura.delete({
     *   where: {
     *     // ... filter to delete one Leitura
     *   }
     * })
     *
     */
    delete<T extends LeituraDeleteArgs>(args: Prisma.SelectSubset<T, LeituraDeleteArgs<ExtArgs>>): Prisma.Prisma__LeituraClient<runtime.Types.Result.GetResult<Prisma.$LeituraPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Leitura.
     * @param {LeituraUpdateArgs} args - Arguments to update one Leitura.
     * @example
     * // Update one Leitura
     * const leitura = await prisma.leitura.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends LeituraUpdateArgs>(args: Prisma.SelectSubset<T, LeituraUpdateArgs<ExtArgs>>): Prisma.Prisma__LeituraClient<runtime.Types.Result.GetResult<Prisma.$LeituraPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Leituras.
     * @param {LeituraDeleteManyArgs} args - Arguments to filter Leituras to delete.
     * @example
     * // Delete a few Leituras
     * const { count } = await prisma.leitura.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends LeituraDeleteManyArgs>(args?: Prisma.SelectSubset<T, LeituraDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Leituras.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeituraUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Leituras
     * const leitura = await prisma.leitura.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends LeituraUpdateManyArgs>(args: Prisma.SelectSubset<T, LeituraUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Leituras and returns the data updated in the database.
     * @param {LeituraUpdateManyAndReturnArgs} args - Arguments to update many Leituras.
     * @example
     * // Update many Leituras
     * const leitura = await prisma.leitura.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Leituras and only return the `id`
     * const leituraWithIdOnly = await prisma.leitura.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends LeituraUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, LeituraUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeituraPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Leitura.
     * @param {LeituraUpsertArgs} args - Arguments to update or create a Leitura.
     * @example
     * // Update or create a Leitura
     * const leitura = await prisma.leitura.upsert({
     *   create: {
     *     // ... data to create a Leitura
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Leitura we want to update
     *   }
     * })
     */
    upsert<T extends LeituraUpsertArgs>(args: Prisma.SelectSubset<T, LeituraUpsertArgs<ExtArgs>>): Prisma.Prisma__LeituraClient<runtime.Types.Result.GetResult<Prisma.$LeituraPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Leituras.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeituraCountArgs} args - Arguments to filter Leituras to count.
     * @example
     * // Count the number of Leituras
     * const count = await prisma.leitura.count({
     *   where: {
     *     // ... the filter for the Leituras we want to count
     *   }
     * })
    **/
    count<T extends LeituraCountArgs>(args?: Prisma.Subset<T, LeituraCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LeituraCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Leitura.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeituraAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LeituraAggregateArgs>(args: Prisma.Subset<T, LeituraAggregateArgs>): Prisma.PrismaPromise<GetLeituraAggregateType<T>>;
    /**
     * Group by Leitura.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeituraGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends LeituraGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: LeituraGroupByArgs['orderBy'];
    } : {
        orderBy?: LeituraGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, LeituraGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLeituraGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Leitura model
     */
    readonly fields: LeituraFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Leitura.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__LeituraClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the Leitura model
 */
export interface LeituraFieldRefs {
    readonly id: Prisma.FieldRef<"Leitura", 'Int'>;
    readonly temperatura: Prisma.FieldRef<"Leitura", 'Float'>;
    readonly umidadeAr: Prisma.FieldRef<"Leitura", 'Float'>;
    readonly qualidadeAr: Prisma.FieldRef<"Leitura", 'Float'>;
    readonly umidadeSolo: Prisma.FieldRef<"Leitura", 'Float'>;
    readonly ventilador: Prisma.FieldRef<"Leitura", 'Boolean'>;
    readonly bomba: Prisma.FieldRef<"Leitura", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"Leitura", 'DateTime'>;
}
/**
 * Leitura findUnique
 */
export type LeituraFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Leitura
     */
    select?: Prisma.LeituraSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Leitura
     */
    omit?: Prisma.LeituraOmit<ExtArgs> | null;
    /**
     * Filter, which Leitura to fetch.
     */
    where: Prisma.LeituraWhereUniqueInput;
};
/**
 * Leitura findUniqueOrThrow
 */
export type LeituraFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Leitura
     */
    select?: Prisma.LeituraSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Leitura
     */
    omit?: Prisma.LeituraOmit<ExtArgs> | null;
    /**
     * Filter, which Leitura to fetch.
     */
    where: Prisma.LeituraWhereUniqueInput;
};
/**
 * Leitura findFirst
 */
export type LeituraFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Leitura
     */
    select?: Prisma.LeituraSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Leitura
     */
    omit?: Prisma.LeituraOmit<ExtArgs> | null;
    /**
     * Filter, which Leitura to fetch.
     */
    where?: Prisma.LeituraWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Leituras to fetch.
     */
    orderBy?: Prisma.LeituraOrderByWithRelationInput | Prisma.LeituraOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Leituras.
     */
    cursor?: Prisma.LeituraWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Leituras from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Leituras.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Leituras.
     */
    distinct?: Prisma.LeituraScalarFieldEnum | Prisma.LeituraScalarFieldEnum[];
};
/**
 * Leitura findFirstOrThrow
 */
export type LeituraFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Leitura
     */
    select?: Prisma.LeituraSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Leitura
     */
    omit?: Prisma.LeituraOmit<ExtArgs> | null;
    /**
     * Filter, which Leitura to fetch.
     */
    where?: Prisma.LeituraWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Leituras to fetch.
     */
    orderBy?: Prisma.LeituraOrderByWithRelationInput | Prisma.LeituraOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Leituras.
     */
    cursor?: Prisma.LeituraWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Leituras from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Leituras.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Leituras.
     */
    distinct?: Prisma.LeituraScalarFieldEnum | Prisma.LeituraScalarFieldEnum[];
};
/**
 * Leitura findMany
 */
export type LeituraFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Leitura
     */
    select?: Prisma.LeituraSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Leitura
     */
    omit?: Prisma.LeituraOmit<ExtArgs> | null;
    /**
     * Filter, which Leituras to fetch.
     */
    where?: Prisma.LeituraWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Leituras to fetch.
     */
    orderBy?: Prisma.LeituraOrderByWithRelationInput | Prisma.LeituraOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Leituras.
     */
    cursor?: Prisma.LeituraWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Leituras from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Leituras.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Leituras.
     */
    distinct?: Prisma.LeituraScalarFieldEnum | Prisma.LeituraScalarFieldEnum[];
};
/**
 * Leitura create
 */
export type LeituraCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Leitura
     */
    select?: Prisma.LeituraSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Leitura
     */
    omit?: Prisma.LeituraOmit<ExtArgs> | null;
    /**
     * The data needed to create a Leitura.
     */
    data: Prisma.XOR<Prisma.LeituraCreateInput, Prisma.LeituraUncheckedCreateInput>;
};
/**
 * Leitura createMany
 */
export type LeituraCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Leituras.
     */
    data: Prisma.LeituraCreateManyInput | Prisma.LeituraCreateManyInput[];
};
/**
 * Leitura createManyAndReturn
 */
export type LeituraCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Leitura
     */
    select?: Prisma.LeituraSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Leitura
     */
    omit?: Prisma.LeituraOmit<ExtArgs> | null;
    /**
     * The data used to create many Leituras.
     */
    data: Prisma.LeituraCreateManyInput | Prisma.LeituraCreateManyInput[];
};
/**
 * Leitura update
 */
export type LeituraUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Leitura
     */
    select?: Prisma.LeituraSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Leitura
     */
    omit?: Prisma.LeituraOmit<ExtArgs> | null;
    /**
     * The data needed to update a Leitura.
     */
    data: Prisma.XOR<Prisma.LeituraUpdateInput, Prisma.LeituraUncheckedUpdateInput>;
    /**
     * Choose, which Leitura to update.
     */
    where: Prisma.LeituraWhereUniqueInput;
};
/**
 * Leitura updateMany
 */
export type LeituraUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Leituras.
     */
    data: Prisma.XOR<Prisma.LeituraUpdateManyMutationInput, Prisma.LeituraUncheckedUpdateManyInput>;
    /**
     * Filter which Leituras to update
     */
    where?: Prisma.LeituraWhereInput;
    /**
     * Limit how many Leituras to update.
     */
    limit?: number;
};
/**
 * Leitura updateManyAndReturn
 */
export type LeituraUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Leitura
     */
    select?: Prisma.LeituraSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Leitura
     */
    omit?: Prisma.LeituraOmit<ExtArgs> | null;
    /**
     * The data used to update Leituras.
     */
    data: Prisma.XOR<Prisma.LeituraUpdateManyMutationInput, Prisma.LeituraUncheckedUpdateManyInput>;
    /**
     * Filter which Leituras to update
     */
    where?: Prisma.LeituraWhereInput;
    /**
     * Limit how many Leituras to update.
     */
    limit?: number;
};
/**
 * Leitura upsert
 */
export type LeituraUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Leitura
     */
    select?: Prisma.LeituraSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Leitura
     */
    omit?: Prisma.LeituraOmit<ExtArgs> | null;
    /**
     * The filter to search for the Leitura to update in case it exists.
     */
    where: Prisma.LeituraWhereUniqueInput;
    /**
     * In case the Leitura found by the `where` argument doesn't exist, create a new Leitura with this data.
     */
    create: Prisma.XOR<Prisma.LeituraCreateInput, Prisma.LeituraUncheckedCreateInput>;
    /**
     * In case the Leitura was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.LeituraUpdateInput, Prisma.LeituraUncheckedUpdateInput>;
};
/**
 * Leitura delete
 */
export type LeituraDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Leitura
     */
    select?: Prisma.LeituraSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Leitura
     */
    omit?: Prisma.LeituraOmit<ExtArgs> | null;
    /**
     * Filter which Leitura to delete.
     */
    where: Prisma.LeituraWhereUniqueInput;
};
/**
 * Leitura deleteMany
 */
export type LeituraDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Leituras to delete
     */
    where?: Prisma.LeituraWhereInput;
    /**
     * Limit how many Leituras to delete.
     */
    limit?: number;
};
/**
 * Leitura without action
 */
export type LeituraDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Leitura
     */
    select?: Prisma.LeituraSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Leitura
     */
    omit?: Prisma.LeituraOmit<ExtArgs> | null;
};
//# sourceMappingURL=Leitura.d.ts.map