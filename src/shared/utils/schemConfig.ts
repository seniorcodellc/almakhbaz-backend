const schemConfig = ({ transform }: { transform?: (doc: any, ret: any) => any } = {}) => ({
    timestamps: true,
    toJSON: {
        transform: (doc: any, ret: any) => {
            if (ret._id) {
                ret.id = ret._id.toString();
                delete ret._id;
            }
            delete ret.__v;
            if (transform) {
                return transform(doc, ret);
            }
            return ret;
        },
    },
});

export default schemConfig;