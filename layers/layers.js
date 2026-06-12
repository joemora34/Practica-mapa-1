var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_NDVI_1 = new ol.format.GeoJSON();
var features_NDVI_1 = format_NDVI_1.readFeatures(json_NDVI_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NDVI_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NDVI_1.addFeatures(features_NDVI_1);
var lyr_NDVI_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NDVI_1, 
                style: style_NDVI_1,
                popuplayertitle: 'NDVI',
                interactive: true,
    title: 'NDVI<br />\
    <img src="styles/legend/NDVI_1_0.png" /> -0.392 - 0.203<br />\
    <img src="styles/legend/NDVI_1_1.png" /> 0.203 - 0.27<br />\
    <img src="styles/legend/NDVI_1_2.png" /> 0.27 - 0.304<br />\
    <img src="styles/legend/NDVI_1_3.png" /> 0.304 - 0.341<br />\
    <img src="styles/legend/NDVI_1_4.png" /> 0.341 - 0.488<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_NDVI_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_NDVI_1];
lyr_NDVI_1.set('fieldAliases', {'id': 'id', 'left': 'left', 'top': 'top', 'right': 'right', 'bottom': 'bottom', 'row_index': 'row_index', 'col_index': 'col_index', '_NDVImean': '_NDVImean', '_NDVImedian': '_NDVImedian', '_NDVIstdev': '_NDVIstdev', });
lyr_NDVI_1.set('fieldImages', {'id': '', 'left': '', 'top': '', 'right': '', 'bottom': '', 'row_index': '', 'col_index': '', '_NDVImean': '', '_NDVImedian': '', '_NDVIstdev': '', });
lyr_NDVI_1.set('fieldLabels', {'id': 'no label', 'left': 'no label', 'top': 'no label', 'right': 'no label', 'bottom': 'no label', 'row_index': 'no label', 'col_index': 'no label', '_NDVImean': 'no label', '_NDVImedian': 'no label', '_NDVIstdev': 'no label', });
lyr_NDVI_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});