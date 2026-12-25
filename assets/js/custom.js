/**
 * 获取搜索参数填充至搜索区，自动触发搜索
 */
// let searchKey = getUrlParam('searchKey')
// if (searchKey) {
//   $('.md-search__input').attr('value', searchKey)
//   $('.md-search__input').focus()
//   $('.md-search__input').blur()
// }

// function getUrlParam (name) {
//   let reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)')
//   let r = window.location.search.substr(1).match(reg)
//   if (r != null) return unescape(r[2])
//   return null
// }

/**
 * 图片放大插件初始化
 */
$(document).ready(function () {

  let plantform = null,
  mapJson = {
    'A7': 0,
    'arm9': 1,
    'x86-linux': 2,
    'A53': 3,
    'A9': 4
  },
  modelPlantform = null;
  $.getJSON("../../assets/json/modelPlantform.json", function (json) {
    modelPlantform = json;
    // 选择框选中handler(型号)
    $('#editable-select-model').editableSelect({
      effects: 'fade',
      duration: 200,
      appendTo: 'body',
    }).on('select.editable-select', function () {
      for (const key in modelPlantform) {
        if (modelPlantform[key].length > 0) {
          if (modelPlantform[key].includes($('#editable-select-model').val())) {
            plantform = mapJson[key];
          }
        }
      }
    });

    // 跳转打开新的标签页(a链接 型号)
    $("#downLoadModel").on('click', function () {
      let newWindowDomain = window.location.origin;
      // 本地操作
      if (window.location.origin.includes('127.0.0.1')) {
        newWindowDomain = 'https://dingiiot.com';
      }
      if ($('#editable-select-model').val()) {
        window.open(newWindowDomain + '/#/upgrade-upgrade?gwModel=' + $('#editable-select-model').val());
      } else {
        window.open(newWindowDomain + '/#/upgrade-upgrade');
      }
    })
    
    // 跳转打开新的标签页(a链接 驱动)
    $("#downLoadDrive").on('click', function () {
      let newWindowDomain = window.location.origin;
      if (window.location.origin.includes('127.0.0.1')) {
        newWindowDomain = 'https://dingiiot.com';
      }
      if ($('#editable-select-model').val()) {
        if (plantform != null) {
          window.open(newWindowDomain + '/#/upgrade-drivemanage?plantform=' + plantform + '&mainVer=4');
        } else {
          window.open(newWindowDomain + '/#/upgrade-drivemanage');
        }
      } else {
        plantform = null;
        window.open(newWindowDomain + '/#/upgrade-drivemanage');
      }
    })
  })

  let productImageGroups = []
  $('.img-fluid').each(function () {
    let productImageSource = $(this).attr('src')
    let productImageTag = $(this).attr('tag')
    let productImageTitle = $(this).attr('title')
    if (productImageTitle) {
      productImageTitle = 'title="' + productImageTitle + '" '
    }
    else {
      productImageTitle = ''
    }
    $(this).
        wrap('<a class="boxedThumb ' + productImageTag + '" ' +
            productImageTitle + 'href="' + productImageSource + '"></a>')
    productImageGroups.push('.' + productImageTag)
  })
  jQuery.unique(productImageGroups)
  productImageGroups.forEach(productImageGroupsSet)

  function productImageGroupsSet (value) {
    $(value).simpleLightbox()
  }
})


