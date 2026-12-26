const schemConfig  = {
    timestamps: true,
    toJSON: {
        transform: (doc: any, ret: any) => {
            ret.id = ret._id.toString();
            delete ret._id;
            delete ret.__v;
        }
    }
}
export default schemConfig;