"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parse = void 0;
var Y_1 = require("./Y");
var lib_1 = require("lib");
var parse;
exports.parse = parse;
exports.parse = parse = (0, Y_1.Y)(function (parse) { return function (ast) {
    if (ast.type === 'ObjectLiteral') {
        var obj_1 = {};
        ast.properties.forEach(function (property) {
            if (property) {
                if (property.type === 'PropertyDefinition') {
                    (0, lib_1.$inferHasValue)(property)('shortNotation', lib_1.TP.Bool(true))(function (propShortNotation) {
                        console.log('shortNotation');
                        throw new Error();
                    }, function (prop) {
                        var name = prop.name, valueAst = prop.value;
                        var value = parse(valueAst);
                        (0, lib_1.$inferHasValue)(name)('type', 'ComputedPropertyName')(function (computedName) {
                            var leaf = computedName.computed.leafs[0];
                            var name = parse(leaf);
                            if (typeof name === 'string' || typeof name === 'number') {
                                obj_1[name] = value;
                            }
                            else {
                                throw new Error();
                            }
                        }, function (name) { return (0, lib_1.$inferHasValue)(name)('type', 'Identifier')(function (identifer) {
                            obj_1[identifer.name] = value;
                        }, function (literal) {
                            obj_1[literal.value] = value;
                        }); });
                    });
                }
                else if (property.type === 'SpreadElement') {
                    var spread = parse(property.spread);
                    if (typeof spread === 'object') {
                        Object.assign(obj_1, spread);
                    }
                }
            }
        });
        return obj_1;
    }
    else if (ast.type === 'ArrayLiteral') {
        var array_1 = [];
        for (var i = 0, n = ast.elements.length; i ^ n; i++) {
            var element = ast.elements[i];
            if (element) {
                (0, lib_1.$inferHasValue)(element)('type', 'EmptyElement')(function (emptyElement) { }, function (element) { return (0, lib_1.$inferHasValue)(element)('type', 'SpreadElement')(function (spreadElement) {
                    var spread = parse(spreadElement.spread);
                    if (Array.isArray(spread)) {
                        array_1 = spread;
                    }
                }, function (elementAst) {
                    var element = parse(elementAst);
                    array_1.push(element);
                }); });
            }
        }
        return array_1;
    }
    else if (ast.type === 'Literal') {
        var literal = ast.value;
        return literal;
    }
    throw new Error();
}; });
