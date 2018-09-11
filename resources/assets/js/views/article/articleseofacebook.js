/**
* Class ArticleSeoFacebookView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleSeoFacebookView = Backbone.View.extend({
        el: '#tab_facebook',
        events: {
            'submit #form-article-seo-facebook': 'addArticleSeoFacebook'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            // Initialize attributes
			this.$wrapperImgToCropFacebook = this.$('#wrap-facebook-uploader-tocrop');

			// console.log('existe: ', typeof $.fn.imageUploaderCrop  !== 'undefined');
			// if(this.$wrapperImgToCropFacebook.data('imageUploaderCrop') !== 'undefined'){
			// 	console.log('entra');
			// 	// this.$wrapperImgToCropFacebook.imageUploaderCrop('destroy');
			// 	$.fn.imageUploaderCrop.destroy();
			// }
			
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
			
            setTimeout(function(){
                this.setImgUploaderCropFacebook();
            }.bind(this), 200);
        },

        /*
         * Add article seo
        */
        addArticleSeoFacebook: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            data.seo = true;

            this.model.save( data, {patch: true, wait: true} );
        },

        // ===============================================================
		//              start of image uploader crop facebook
		// ===============================================================

		/**
		* set image uploader crop
		*/
		setImgUploaderCropFacebook: function () {

			var _this = this,
				preventDuplicity = false;

// 			console.log('fn: ', 
// this.$wrapperImgToCropFacebook.data('imageUploaderCrop'));

// 			if( typeof this.$wrapperImgToCropFacebook.data('imageUploaderCrop') !== 'undefined' ){
// 				// console.log('entra');
// 				// console.log('fn2: ', _this.$wrapperImgToCropFacebook.off('imageUploaderCrop'));
// 				// _this.$wrapperImgToCropFacebook.off('imageUploaderCrop');
// 				preventDuplicity = true;
// 			}


			this.$wrapperImgToCropFacebook.imageUploaderCrop({
                formCrop: this.$('#form-article-seo-facebook'),
                imgCrop: this.$('#img-facebook-tocrop'),
                previewImg: this.$('#facebook-preview-tocrop'),
                uploaderImg: this.$('#uploader-facebook-image'),
				templateImgUploader: 'qq-img-uploader-crop-template',
				btnToCrop: this.$('#btn-to-crop-facebook'),
				// preventDuplicity: preventDuplicity,
				configImg: {
					maxWidthImg : 780 * 4,
					maxHeightImg : 520 * 4,
					minWidthImg : 780,
					minHeightImg : 520
				},
				uploadding: {
					inputName: 'file',
					endpoint: document.url + Route.route('file.temp'),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content')
					}
				},
                messages: window._tp.messages,
				cropping: {
					endpoint: document.url + Route.route('file.crop'),
					params: {}
				},
				extraDropzones: [this.$('#image-crop-facebook')],
				// Events handlers
				callbacks: {
					onLoadImg: function ($uploaderImg, id, name) {

						window.Misc.setSpinner( $uploaderImg );
					},
					onCompleteLoad: function ($uploaderImg, id, name, res) {
						$uploaderImg.find('.qq-uploader').css( {'border': 'none'} );

						window.Misc.removeSpinner({
							'wrap': $uploaderImg,
							'direct': false
						});

                        if(res.success){
                            window.Misc.showAlertBox({
                                text: 'La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!',
                                type: 'info'
                            });
                        }
					},
					onCropping: function (jcrop_img) {
						window.Misc.setSpinner( this.$element.find('.iuc__content-image-to-crop') );
					},
					onCropComplete: function (jcrop_img, resp, jqXHR) {
						// response success or error
						var confCrop = {},
							type = resp.success ? 'success' : 'alert',
							text = resp.success ?
								(resp.message !== undefined ? resp.message : '')
								: resp.errors;

						if( _.isObject( resp.errors ) ){

							var listError = '<ul>';

							$.each(resp.errors, function(field, item) {
								 listError += '<li>'+ item[0] +'</li>';
							});
							listError += '</ul>';

							text = listError;
						}

						var conf = {
							wrapper: this.$element.find('.iuc__content-image-to-crop'),
							text: text,
							type: type
						};
						confCrop = $.extend({}, _this.configAlert, conf);

						if( resp.success !== undefined ) {
							if( resp.success ){
								_this.model.set('imagen_facebook_contenido', resp.file_path);
                                _this.$('[name="imagen_facebook_contenido"]').val(resp.file_path);
                                window.Misc.showAlertBox( confCrop );
							}else{
								window.Misc.showAlertBox( confCrop );
							}
						}

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
					},
					onCropError: function (jcrop_img, jqXHR, error) {
						var confCrop = {},
							conf = {
								wrapper: this.$element.find('.iuc__content-image-to-crop'),
								text: 'La imagen no puede ser ajustada.',
								type: 'alert',
								close: true
							};

						confCrop = $.extend({}, _this.configAlert, conf);

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
						window.Misc.showAlertBox( confCrop );
					}
				},
                showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		}
   });

})(jQuery, this, this.document);
