var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 0.500000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_Union_Council_1 = new ol.format.GeoJSON();
var features_Union_Council_1 = format_Union_Council_1.readFeatures(json_Union_Council_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Union_Council_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Union_Council_1.addFeatures(features_Union_Council_1);
var lyr_Union_Council_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Union_Council_1, 
                style: style_Union_Council_1,
                popuplayertitle: 'Union_Council',
                interactive: false,
    title: 'Union_Council<br />\
    <img src="styles/legend/Union_Council_1_0.png" /> Hyderabad<br />\
    <img src="styles/legend/Union_Council_1_1.png" /> Jamshoro<br />\
    <img src="styles/legend/Union_Council_1_2.png" /> Matiari<br />' });
var format_Tehsil_Boundary_2 = new ol.format.GeoJSON();
var features_Tehsil_Boundary_2 = format_Tehsil_Boundary_2.readFeatures(json_Tehsil_Boundary_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tehsil_Boundary_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tehsil_Boundary_2.addFeatures(features_Tehsil_Boundary_2);
var lyr_Tehsil_Boundary_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tehsil_Boundary_2, 
                style: style_Tehsil_Boundary_2,
                popuplayertitle: 'Tehsil_Boundary',
                interactive: false,
    title: 'Tehsil_Boundary<br />\
    <img src="styles/legend/Tehsil_Boundary_2_0.png" /> HYDERABAD<br />\
    <img src="styles/legend/Tehsil_Boundary_2_1.png" /> JAMSHORO<br />\
    <img src="styles/legend/Tehsil_Boundary_2_2.png" /> MATIARI<br />' });
var format_District_Boundarycopy_3 = new ol.format.GeoJSON();
var features_District_Boundarycopy_3 = format_District_Boundarycopy_3.readFeatures(json_District_Boundarycopy_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_District_Boundarycopy_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_District_Boundarycopy_3.addFeatures(features_District_Boundarycopy_3);
var lyr_District_Boundarycopy_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_District_Boundarycopy_3, 
                style: style_District_Boundarycopy_3,
                popuplayertitle: 'District_Boundary copy',
                interactive: false,
                title: '<img src="styles/legend/District_Boundarycopy_3.png" /> District_Boundary copy'
            });
var format_tb_cases_each_hex_4 = new ol.format.GeoJSON();
var features_tb_cases_each_hex_4 = format_tb_cases_each_hex_4.readFeatures(json_tb_cases_each_hex_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tb_cases_each_hex_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tb_cases_each_hex_4.addFeatures(features_tb_cases_each_hex_4);
var lyr_tb_cases_each_hex_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tb_cases_each_hex_4, 
                style: style_tb_cases_each_hex_4,
                popuplayertitle: 'tb_cases_each_hex',
                interactive: true,
    title: 'tb_cases_each_hex<br />\
    <img src="styles/legend/tb_cases_each_hex_4_0.png" /> 0<br />\
    <img src="styles/legend/tb_cases_each_hex_4_1.png" /> 1.000000000000000<br />\
    <img src="styles/legend/tb_cases_each_hex_4_2.png" /> 2.000000000000000<br />\
    <img src="styles/legend/tb_cases_each_hex_4_3.png" /> 3.000000000000000<br />\
    <img src="styles/legend/tb_cases_each_hex_4_4.png" /> 4.000000000000000<br />\
    <img src="styles/legend/tb_cases_each_hex_4_5.png" /> 5.000000000000000<br />\
    <img src="styles/legend/tb_cases_each_hex_4_6.png" /> 6.000000000000000<br />\
    <img src="styles/legend/tb_cases_each_hex_4_7.png" /> 7.000000000000000<br />\
    <img src="styles/legend/tb_cases_each_hex_4_8.png" /> 8.000000000000000<br />\
    <img src="styles/legend/tb_cases_each_hex_4_9.png" /> 9.000000000000000<br />\
    <img src="styles/legend/tb_cases_each_hex_4_10.png" /> 11.000000000000000<br />\
    <img src="styles/legend/tb_cases_each_hex_4_11.png" /> 12.000000000000000<br />\
    <img src="styles/legend/tb_cases_each_hex_4_12.png" /> 16.000000000000000<br />\
    <img src="styles/legend/tb_cases_each_hex_4_13.png" /> 24.000000000000000<br />\
    <img src="styles/legend/tb_cases_each_hex_4_14.png" /> 25.000000000000000<br />' });
var group_hexagon = new ol.layer.Group({
                                layers: [lyr_District_Boundarycopy_3,lyr_tb_cases_each_hex_4,],
                                fold: 'open',
                                title: 'hexagon'});

lyr_GoogleMaps_0.setVisible(true);lyr_Union_Council_1.setVisible(true);lyr_Tehsil_Boundary_2.setVisible(true);lyr_District_Boundarycopy_3.setVisible(true);lyr_tb_cases_each_hex_4.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_Union_Council_1,lyr_Tehsil_Boundary_2,group_hexagon];
lyr_Union_Council_1.set('fieldAliases', {'PROVINCE': 'PROVINCE', 'DISTRICT': 'DISTRICT', 'TEHSIL': 'TEHSIL', 'UC': 'UC', 'UC_C': 'UC_C', 'Flood': 'Flood', 'Area': 'Area', 'TOWN': 'TOWN', 'U_R': 'U_R', 'PROVINCE_C': 'PROVINCE_C', 'DISTRICT_C': 'DISTRICT_C', 'TEHSIL_C': 'TEHSIL_C', 'UC_NAME': 'UC_NAME', 'Data_Sourc': 'Data_Sourc', 'Level': 'Level', 'School': 'School', 'New_Name': 'New_Name', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Tehsil_Boundary_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'PROVINCE': 'PROVINCE', 'DISTRICT': 'DISTRICT', 'TEHSIL': 'TEHSIL', 'SHAPE_Leng': 'SHAPE_Leng', 'Area_Sq_Km': 'Area_Sq_Km', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_District_Boundarycopy_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'PROVINCE': 'PROVINCE', 'DISTRICT': 'DISTRICT', 'Shape_Leng': 'Shape_Leng', 'ADMIN_UNIT': 'ADMIN_UNIT', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Le_2': 'Shape_Le_2', 'Shape_Area': 'Shape_Area', });
lyr_tb_cases_each_hex_4.set('fieldAliases', {'id': 'id', 'left': 'left', 'top': 'top', 'right': 'right', 'bottom': 'bottom', 'tb_cases': 'tb_cases', 'district': 'district', 'rank': 'rank', 'x_y_x': 'x_y_x', 'x_y_y': 'x_y_y', });
lyr_Union_Council_1.set('fieldImages', {'PROVINCE': 'TextEdit', 'DISTRICT': 'TextEdit', 'TEHSIL': 'TextEdit', 'UC': 'TextEdit', 'UC_C': 'Range', 'Flood': 'TextEdit', 'Area': 'TextEdit', 'TOWN': 'TextEdit', 'U_R': 'TextEdit', 'PROVINCE_C': 'Range', 'DISTRICT_C': 'Range', 'TEHSIL_C': 'Range', 'UC_NAME': 'TextEdit', 'Data_Sourc': 'TextEdit', 'Level': 'TextEdit', 'School': 'TextEdit', 'New_Name': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Tehsil_Boundary_2.set('fieldImages', {'OBJECTID': 'Range', 'PROVINCE': 'TextEdit', 'DISTRICT': 'TextEdit', 'TEHSIL': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Area_Sq_Km': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_District_Boundarycopy_3.set('fieldImages', {'OBJECTID': 'Range', 'PROVINCE': 'TextEdit', 'DISTRICT': 'TextEdit', 'Shape_Leng': 'TextEdit', 'ADMIN_UNIT': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Le_2': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_tb_cases_each_hex_4.set('fieldImages', {'id': 'TextEdit', 'left': 'TextEdit', 'top': 'TextEdit', 'right': 'TextEdit', 'bottom': 'TextEdit', 'tb_cases': 'TextEdit', 'district': 'TextEdit', 'rank': 'TextEdit', 'x_y_x': 'TextEdit', 'x_y_y': 'TextEdit', });
lyr_Union_Council_1.set('fieldLabels', {'PROVINCE': 'no label', 'DISTRICT': 'no label', 'TEHSIL': 'no label', 'UC': 'no label', 'UC_C': 'no label', 'Flood': 'no label', 'Area': 'no label', 'TOWN': 'no label', 'U_R': 'no label', 'PROVINCE_C': 'no label', 'DISTRICT_C': 'no label', 'TEHSIL_C': 'no label', 'UC_NAME': 'no label', 'Data_Sourc': 'no label', 'Level': 'no label', 'School': 'no label', 'New_Name': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Tehsil_Boundary_2.set('fieldLabels', {'OBJECTID': 'no label', 'PROVINCE': 'no label', 'DISTRICT': 'no label', 'TEHSIL': 'no label', 'SHAPE_Leng': 'no label', 'Area_Sq_Km': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', });
lyr_District_Boundarycopy_3.set('fieldLabels', {'OBJECTID': 'no label', 'PROVINCE': 'no label', 'DISTRICT': 'no label', 'Shape_Leng': 'no label', 'ADMIN_UNIT': 'no label', 'Shape_Le_1': 'no label', 'Shape_Le_2': 'no label', 'Shape_Area': 'no label', });
lyr_tb_cases_each_hex_4.set('fieldLabels', {'id': 'inline label - always visible', 'left': 'hidden field', 'top': 'hidden field', 'right': 'hidden field', 'bottom': 'hidden field', 'tb_cases': 'inline label - always visible', 'district': 'inline label - always visible', 'rank': 'inline label - always visible', 'x_y_x': 'inline label - always visible', 'x_y_y': 'inline label - always visible', });
lyr_tb_cases_each_hex_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});