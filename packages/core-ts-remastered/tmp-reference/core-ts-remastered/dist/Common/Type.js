//https://github.com/microsoft/TypeScript/issues/32917
//https://stackoverflow.com/questions/47464913/intersection-of-mapped-types
var x = [5, 1, 4, 2, 3];
var FormArray = /** @class */ (function () {
    function FormArray(value) {
        this.value = value;
    }
    FormArray.prototype.get = function (index) {
        return this.value[index];
    };
    FormArray.prototype.get_ = function (index) {
        return this.value[index];
    };
    return FormArray;
}());
new FormArray([3, 4, 1]).get_(2);
