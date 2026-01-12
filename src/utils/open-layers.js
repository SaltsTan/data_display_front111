import proj4 from "proj4";
import Units from "ol/proj/Units";
import Point from "ol/geom/Point";
import { XYZ } from "ol/source";
import { Circle, Polygon } from "ol/geom";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import LineString from "ol/geom/LineString";
import TileLayer from "ol/layer/Tile.js";
import { useEnv } from "@/hooks/useEnv.js";
import { isDubbleArr } from "@/utils/index.js";
import Select from "ol/interaction/Select";
import { fromCircle } from "ol/geom/Polygon.js";
import { Feature, Map, Overlay, View } from "ol";
import { pointerMove } from "ol/events/condition";
import { defaults as defaultControls } from "ol/control";
import { Fill, Icon, Stroke, Style, Text } from "ol/style";
import { useTileCache } from "@/hooks/useOpenlayerCache.js";
import { addCoordinateTransforms, addProjection, fromLonLat, Projection, toLonLat } from "ol/proj";

const { VITE_GD_MAP_URL, VITE_MAP_URL, VITE_MAP_LAYER, VITE_MAP_IP_HTTPS, VITE_MAP_PORT_HTTPS, VITE_MAP_IP, VITE_MAP_PORT, VITE_USE_GD_MAP } = useEnv();

const isHttps = location.protocol === "https:";

const config = {
  mapUrl: VITE_MAP_URL,
  mapTitle: VITE_MAP_LAYER,
  insideCenter: [440757.25, 3169994.89],
  center: [104.4230580928561, 28.635549187516972],
  extendRange: [104.36443065720395, 28.628567024888177, 104.43304088560349, 28.65989583928717],
  insideExtendRange: [437863.94863299996, 3168243.108838, 444561.04863299994, 3171730.208838],
  zoom: 18, // 缩放层级
  projection: new Projection({
    units: Units.METERS,
    extent: [437863.94863299996, 3168243.108838, 444561.04863299994, 3171730.208838],
  }), // 坐标系
  minZoom: 15, // 地图缩放最小级别
  maxZoom: 22, // 地图缩放最大级别
  wrapX: true, // 是否在地图水平坐标轴上重复
  maxDistance: 10000,
  insideZoom: 1.8,
  insideMinZoom: 1,
  insideMaxZoom: 4,
};

/**
 * 默认标记样式
 */
const defaultPointOption = {
  image: {
    anchor: [0.5, 1], // 锚点
    opacity: 1,
    scale: 0.4,
    cursor: "pointer",
    //src: require("@/assets/images/sxt.png"), // 标记显示的logo图片
  },
  text: {
    text: "标记信息",
    font: "bold 16px 黑体", // 文字样式
    textAlign: "center", // 文字对其方式，居中
    offsetY: -27, // Y方向偏移
    fill: new Fill({
      color: "black", // 设置文字颜色
    }),
  },
};

/**
 * 默认线条样式
 */

const defaultLineOption = {
  color: "yellow",
  width: 4,
};

const defaultPolygonStyle = {
  // 填充色
  fill: new Fill({
    color: "rgba(209, 19, 19, 0.2)",
  }),
  // 边线颜色
  stroke: new Stroke({
    color: "rgba(255,204,51,0)",
    width: 2,
  }),
};

/**
 * 初始化室内地图
 * @param map {*} 地图容器
 * @param mapCenter 室内地图中心点
 * @param title 地图名
 * @param range 区域的四至范围
 * @param zoom {*} 室内地图缩放级别
 * @returns {*} 地图实例
 */
export function initMapClientInside({ map, mapCenter = config.insideCenter, title, range = config.insideExtendRange, zoom = config.insideZoom }) {
  //定义2362坐标系，高斯3带投影
  proj4.defs("EPSG:2362", "+proj=tmerc +a=6378137 +b=6356752.31414036 +lat_0=0 +lon_0=114 +x_0=38500000+y_0=0 +ellps=GRS80 +units=m +no_defs");
  const projection = new Projection({
    code: "EPSG:2362",
    extent: range,
    units: "m",
    axisOrientation: "neu",
    global: false,
  });
  //结合proj4在ol3中自定义坐标系
  addProjection(projection);
  addCoordinateTransforms(
    "EPSG:4326",
    "EPSG:2362",
    function (coordinate) {
      return proj4("EPSG:4326", "EPSG:2362", coordinate);
    },
    function (coordinate) {
      return proj4("EPSG:2362", "EPSG:4326", coordinate);
    }
  );
  const view = new View({
    center: mapCenter || config.center,
    maxZoom: config.insideMaxZoom,
    minZoom: config.insideMinZoom,
    zoom,
    extent: range,
    projection: projection,
  });
  //初始化地图容器
  const mapClient = new Map({
    target: map,
    view: view,
    controls: defaultControls({
      zoom: false, // 隐藏放大/缩小控件
      attribution: false,
      rotate: false,
    }),
  });
  //初始化地图文档图层对象
  // eslint-disable-next-line
  const mapDocLayer = new Zondy.Map.MapDocTileLayer("MapGIS IGS MapDocLayer", title || VITE_MAP_LAYER, {
    ip: isHttps ? VITE_MAP_IP_HTTPS : VITE_MAP_IP,
    port: isHttps ? VITE_MAP_PORT_HTTPS : VITE_MAP_PORT,
    projection: projection,
    zIndex: 0,
  });
  //将地图文档图层加载到地图中
  mapClient.addLayer(mapDocLayer);
  mapClient.render();
  return mapClient;
}

export const to4326 = (coordinate3857) => {
  return toLonLat(coordinate3857);
};
export const from4326 = (coordinate4326) => {
  return fromLonLat(coordinate4326);
};
// 初始化室外地图
const { tileLoadFunction } = useTileCache();

/**
 * 创建地图
 * @param map 地图容器ID
 * @param mapCenter 地图中心点
 * @param title 地图名称
 * @param range 地图的四至范围
 * @returns {Map}
 */
export function initMapClient({ map, mapCenter = config.center, title = config.mapTitle, range = config.extendRange }) {
  let mapClient = null;
  if (VITE_USE_GD_MAP === "1") {
    mapClient = new Map({
      target: map,
      layers: [
        new TileLayer({
          source: new XYZ({
            url: `${VITE_GD_MAP_URL}/{z}/{x}/{y}.png`, // 替换为你的瓦片路径
            // tileGrid: tileGrid, // 绑定自定义网格
            crossOrigin: "anonymous", // 避免跨域问题
            tileLoadFunction,
          }),
          opacity: 0.8, // 可选透明度
        }),
      ],
      view: new View({
        projection: "EPSG:4326",
        center: mapCenter,
        // maxZoom: config.maxZoom,
        // minZoom: config.minZoom,
        zoom: config.zoom,
        extent: [-180, -90, 180, 90],
      }),
      controls: defaultControls({
        zoom: false, // 隐藏放大/缩小控件
        attribution: false,
        rotate: false,
      }),
    });
  } else {
    mapClient = new Map({
      target: map,
      layers: [
        // eslint-disable-next-line
        new Zondy.Map.TileLayer("MapGIS IGS MapDocLayer", title, {
          ip: isHttps ? VITE_MAP_IP_HTTPS : VITE_MAP_IP,
          port: isHttps ? VITE_MAP_PORT_HTTPS : VITE_MAP_PORT,
          opacity: 0.8, // 可选透明度
        }),
      ],
      view: new View({
        projection: "EPSG:4326",
        center: mapCenter,
        maxZoom: config.maxZoom,
        minZoom: config.minZoom,
        zoom: config.zoom,
        extent: range,
      }),
      controls: defaultControls({
        zoom: false, // 隐藏放大/缩小控件
        attribution: false,
        rotate: false,
      }),
    });
  }
  mapClient.render();
  return mapClient;
}

/**
 * 地图标记鼠标hover上去时显示小手状态
 * @param map {*} 地图实例
 * @param cb 回调函数
 */
export function handleMapPointermove(map, cb = null) {
  map.on("pointermove", (e) => {
    const pixel = map.getEventPixel(e.originalEvent);
    const hit = map.hasFeatureAtPixel(pixel);
    map.getTargetElement().style.cursor = hit ? "pointer" : null;
    if (cb) {
      const feature = map.forEachFeatureAtPixel(e.pixel, (feature) => feature);
      // 鼠标移入事件
      if (feature) {
        cb(e.coordinate, feature);
      } else {
        cb(e.coordinate);
      }
    }
  });
}

/**
 * 根据Id获取feture
 */
function getFeature(layer, id) {
  const vectorSource = layer.getSource();
  return vectorSource.getFeatureById(id); // 通过 id 获取特征
}

/**
 * 给地图上添加标记点
 * 在地图中添加标记点的时候，需要在调用的地方创建一个图层(new VectorLayer)，给点位添加完数据后，需要手动将这个图层添加到地图中
 * @param layer {*} 图层
 * @param center {Array} 点位坐标
 * @param option {Object} 配置信息
 * @param data {Object} 标记点数据信息，弹窗数据信息
 * @param type {String} 标记点类型
 * @param isClear {Boolean} 是否清空图层上要素
 */
export function createdPoint({ layer, center, option, data = {}, type = "point", isClear = false }) {
  const iconStyle = new Icon({
    src: option.image.src,
    scale: option.image?.scale || 0.2,
    anchor: option.image?.anchor || [0.5, 0.5], // 修改锚点位置
    anchorXUnits: "fraction",
    anchorYUnits: "fraction",
    crossOrigin: "anonymous",
  });
  const config = {
    image: iconStyle,
  };
  if (option && option.text) {
    config.text = new Text(Object.assign({}, defaultPointOption.text, option && option.text));
  }
  const pointId = data?.id || `point_${Date.now()}`;
  // 检查并移除重复的点
  const existingFeature = getFeature(layer, pointId);
  if (existingFeature) {
    layer.getSource().removeFeature(existingFeature);
  }
  if (isClear) {
    layer.getSource().clear();
  }

  const point = new Feature({
    type,
    data,
    id: pointId,
    geometry: new Point(center),
  });
  point.setId(pointId);
  point.setStyle(new Style(config));
  layer.getSource()?.addFeature(point);
  return point;
}

/**
 * 在地图上绘制线条
 * @param layer
 * @param pointsData {Array} 线路点位
 * @param option {Object} 线路样式配置
 * @param type
 */
export function createdLine({ layer, pointsData, option = {}, type = "line", data = {}, isClear = false }) {
  option = Object.assign({}, defaultLineOption, option);
  const lineId = data?.id || `point_${Date.now()}`;
  // 构造一个线条的Feature
  const line = new Feature({
    type,
    geometry: new LineString(pointsData),
    id: lineId,
    data,
  });
  line.setId(lineId);
  // 设置线条样式
  line.setStyle(
    new Style({
      stroke: new Stroke(option),
    })
  );
  if (isClear) {
    layer.getSource().clear();
  }
  // 将线条添加到数据源中
  layer.getSource().addFeature(line);
  return line;
}

export function clearFeature({ layer, id = "" }) {
  if (id) {
    const existingFeature = getFeature(layer, id);
    if (existingFeature) {
      layer.getSource().removeFeature(existingFeature);
    }
    return;
  }
  layer.getSource().clear();
}

export function clearFeatureByType({ layer, type }) {
  const features = layer?.getSource()?.getFeatures();
  if (features?.length) {
    features.filter((feature) => {
      if (feature?.values_?.type === type) {
        layer.getSource().removeFeature(feature);
      }
    });
  }
}
export function handleFeatureHover({ map, handle }) {
  const selectPointerMove = new Select({
    condition: pointerMove, // 鼠标移动时触发
  });
  map.addInteraction(selectPointerMove);
  // 监听事件
  selectPointerMove.on("select", handle);
}
// 创建多边形
export function createPolygon({ layer, pointsData, polygonStyle = {}, data = {} }) {
  const style = Object.assign({}, defaultPolygonStyle, polygonStyle);
  const polygon = new Feature({
    type: "polygon",
    geometry: new Polygon([pointsData]),
    id: data.id || "polygon-id",
    data,
  });
  if (data.id) {
    clearFeature({ layer, id: data.id });
  }
  // 设置区样式信息
  polygon.setStyle(new Style(style));
  layer.getSource().addFeatures([polygon]);
  return polygon;
}

// 创建圆形
export function createCircle({ layer, map, center, radius, circleStyle = {}, data = {} }) {
  const feature = new Feature({
    geometry: new Circle(center, getRadius(map, radius)),
    id: data.id || "circle-id",
    data,
  });
  if (data.id) {
    clearFeature({ layer, id: data.id });
  }
  feature.setStyle(new Style(circleStyle));
  // 设置区样式信息
  layer.getSource().addFeatures([feature]);
  return feature;
}

export function getConfigByUrl(url) {
  if (url) {
    const config = JSON.parse(url);
    config.range = config.range.map((ele) => Number(ele));
    return config;
  }
  return null;
}

/**
 * 创建图层
 * @returns {*}
 * @param option {{id: string}}
 */
export function createLayer(option = { id: "layer", zIndex: 999 }) {
  return new VectorLayer({
    source: new VectorSource({
      projection: "EPSG:2362",
    }),
    ...Object.assign({ zIndex: 999 }, option),
  });
}

/**
 * 创建弹出框
 * @param option
 * https://openlayers.org/en/latest/apidoc/module-ol_Overlay-Overlay.html
 * @returns {*}
 */
export function createOverlay(option = {}) {
  return new Overlay({
    autoPan: true,
    ...option,
  });
}

/**
 * 地图放大
 * @param map
 * @private
 */
export function zoomIn(map) {
  const zoom = map.getView().getZoom() + 0.5;
  map.getView().animate({ zoom, duration: 300 });
}

/**
 * 地图缩小
 * @param map
 * @private
 */
export function zoomOut(map) {
  const zoom = map.getView().getZoom() - 0.5;
  map.getView().animate({ zoom, duration: 300 });
}

/**
 * 设置地图中心点
 * @param map
 * @param center 中心坐标
 * @param zoom 地图缩放
 */
export function setCenter({ map, mapCenter = config.center, zoom = map.getView().getZoom() }) {
  map.getView().animate({ zoom, center: mapCenter });
}

export function setDeviceCenter({ map, drawType = 3, center }) {
  if (drawType === 4 && isDubbleArr(center)) {
    const midIndex = Math.round((center.length - 1) / 2);
    setCenter({
      map: map,
      mapCenter: center[midIndex],
    });
  } else if (drawType === 3) {
    setCenter({
      map: map,
      mapCenter: [center[0], center[1]],
    });
  }
}

/**
 * 实现全屏
 * @param map 地图容器
 * @param isFull 是否全屏
 * @private
 */
export function fullscreen(map, isFull) {
  if (isFull) {
    if (map.requestFullscreen) {
      map.requestFullscreen();
    } else if (map.webkitRequestFullScreen) {
      map.webkitRequestFullScreen();
    } else if (map.mozRequestFullScreen) {
      map.mozRequestFullScreen();
    } else if (map.msRequestFullscreen) {
      map.msRequestFullscreen();
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
  }
}

// 清空图层
export function clearMapLayer(layer) {
  // 清空图层上所有的 features
  const source = layer.getSource();
  if (source) {
    source.clear();
  }
}

/**
 * 获取当前地图投影中每个单位对应的米数
 * @param map
 * @param radius
 * @returns {number}
 */
export function getRadius(map, radius) {
  const metersPerUnit = map.getView().getProjection().getMetersPerUnit();
  return radius / metersPerUnit;
}

/**
 * 获取指定范围内的feature
 */
export function getFeaturesInRadius(map, vectorLayer, coordinates, filterCondition) {
  const radius = getRadius(map, config.maxDistance);
  const circle = new Circle(coordinates, radius, "XY");
  const polygon = fromCircle(circle);
  const extent = polygon.getExtent();
  // 查询vectorLayer以找到矩形区域内的所有features
  const features = vectorLayer.getSource().getFeaturesInExtent(extent);
  // 过滤掉原始feature（如果需要）
  return filterCondition ? features.filter(filterCondition) : features;
}

export const innerColors = ["#169c63", "#b5630f", "#1c6b7e"];
export const outerColors = ["#169c63", "#b5630f", "#1c6b7e"];

/**
 * 绘制带箭头的折线
 */
export function createTrace({ pointsData, layer, defaultIndex, data }) {
  const lineFeature = new Feature({
    type: "line",
    data,
    id: data.id,
    geometry: new LineString(pointsData),
  });
  lineFeature.setStyle((feature, res) => _lineArrowStyles(feature, res, defaultIndex));
  layer.getSource().addFeature(lineFeature);
  if (data.id) {
    layer.set("data_id", data.id);
    lineFeature.setId(data.id);
  }
  return lineFeature;
}

const arrowRightIcon = new URL("@/assets/images/patrol/arrow-right-1.png", import.meta.url).href;

/**
 * 内部箭头样式
 * 用于每次渲染集合体的时候，OL 均会调用此函数以获得自定义样式
 */
export function _lineArrowStyles(feature, res, defaultColorIndex) {
  const geometry = feature.getGeometry();
  const styles = [
    new Style({
      stroke: new Stroke({
        color: isNaN(defaultColorIndex) ? defaultColorIndex : outerColors[defaultColorIndex],
        width: 6,
      }),
    }),
    new Style({
      stroke: new Stroke({
        color: isNaN(defaultColorIndex) ? defaultColorIndex : innerColors[defaultColorIndex],
        width: 3,
      }),
    }),
  ];

  // 如果几何体不是线条，这返回默认样式
  if (!(geometry instanceof LineString)) return styles;
  // 得到线条长度
  const length = geometry.getLength();
  // 内部箭头间隔距离（像素）
  const step = 50;
  // res 是 OL 自动传入的地图比例系数
  const geoStep = step * res;
  // 得到一共需要绘制多少个 箭头
  const arrowNum = Math.floor(length / geoStep);
  const rotations = [];
  const distances = [0];
  // 分割线条，将折线根据坐标进行分割，并遍历
  // 回调函数将传入开始坐标和结束坐标
  // 利用开始距离和结束距离，得到每段线条的距离和方向信息
  geometry.forEachSegment(function (start, end) {
    const dx = end[0] - start[0];
    const dy = end[1] - start[1];
    const rotation = Math.atan2(dy, dx);
    distances.unshift(Math.sqrt(dx ** 2 + dy ** 2) + distances[0]);
    rotations.push(rotation);
  });
  // 利用之前计算得到的线段矢量信息，生成对应的点样式塞入默认样式中
  // 从而绘制内部箭头
  for (let i = 1; i < arrowNum; ++i) {
    const arrowCoord = geometry.getCoordinateAt(i / arrowNum);
    const d = i * geoStep;
    const grid = distances.findIndex((x) => x <= d);
    styles.push(
      new Style({
        geometry: new Point(arrowCoord),
        image: new Icon({
          src: arrowRightIcon,
          opacity: 1,
          anchor: [0.5, 0.5],
          rotateWithView: true,
          // 读取 rotations 中计算存放的方向信息
          rotation: -rotations[distances.length - grid - 1],
          scale: 0.1,
        }),
      })
    );
  }
  return styles;
}

export function calculPointsCenter(points) {
  let minLan = Infinity,
    minLon = Infinity,
    maxLan = 0,
    maxLon = 0,
    avgLan = 0,
    avgLon = 0;
  points.forEach((ele) => {
    minLan = Math.min(minLan, Number(ele[1]));
    minLon = Math.min(minLon, Number(ele[0]));
    maxLan = Math.max(maxLan, Number(ele[1]));
    maxLon = Math.max(maxLon, Number(ele[0]));
  });
  avgLon = (minLon + maxLon) / 2;
  avgLan = (minLan + maxLan) / 2;
  return { minLan, minLon, maxLan, maxLon, avgLon, avgLan };
}
