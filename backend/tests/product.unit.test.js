const Product = require("../src/model/product");
const ctrl = require("../src/controller/productController");
jest.mock("../src/model/product");

describe('productController unit tests', () => {
    afterEach(() => jest.clearAllMocks());

    //Create Product Test
    test('createProduct calls save and return saved doc', async () => {
        const fakeSave = { _id: '1', name: 'x' };
        Product.mockImplementation(() => ({
            save: jest.fn().mockResolvedValue(fakeSave),
        }));

        const result = await ctrl.createProduct({ name: 'x', price: 1 });
        expect(result).toEqual(fakeSave);
    });

    test('createProduct throws error if save fails', async () => {
        Product.mockImplementation(() => ({
            save: jest.fn().mockRejectedValue(new Error('DB Error')),
        }))

        await expect(ctrl.createProduct({})).rejects.toThrow('DB Error');
    });


    // Get Product Test
    test('getProducts calls Product.find', async () => {
        const sortMock = jest.fn().mockResolvedValue([1, 2]);
        const findMock = jest.spyOn(Product, 'find').mockReturnValue({ sort: sortMock });
        const res = await ctrl.getProducts();
        expect(findMock).toHaveBeenCalledWith({});
        expect(res).toEqual([1, 2]);
    });

    test('getProduct throws error if DB call fails', async () => {
        jest.spyOn(Product, 'find').mockImplementation(() => {
            throw new Error('DB Fail');
        });

        await expect(ctrl.getProducts()).rejects.toThrow('DB Fail');
    });


    // Update PRODUCT Test
    test('update Product returns null if product not found', async () => {
        jest.spyOn(Product, 'findByIdAndUpdate').mockResolvedValue(null);

        const res = await ctrl.updateProduct('nope', { name: 'x' });
        expect(res).toBeNull();
    });

    //Delete Product Test

    test('deleteProduct datetes and return deleted doc', async () => {
        const deleted = { _id: '1', name: 'gone' };

        jest.spyOn(Product, 'findByIdAndDelete').mockResolvedValue(deleted);
        const res = await ctrl.deleteProduct('1');

        expect(Product.findByIdAndDelete).toHaveBeenCalledWith('1');
        expect(res).toEqual(deleted);

    });

    test('delete product returns null if product not found', async () => {
        jest.spyOn(Product, 'findByIdAndDelete').mockResolvedValue(null);

        const res = await ctrl.deleteProduct('nope');
        expect(res).toBeNull();
    });

    test('deleteproduct throws error if db fails', async () => {
        jest.spyOn(Product, 'findByIdAndDelete').mockRejectedValue(new Error('DB Fail'));
        await expect(ctrl.deleteProduct('bad')).rejects.toThrow('DB Fail');
    })
})

