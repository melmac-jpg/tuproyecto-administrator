/**
* Class ProgramCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramCreateEditView = Backbone.View.extend({
        el: '#programs-content',
        templateSurvey: _.template( ($('#survey-program-tpl').html() || '') ),
        templateUrlExternal: _.template( ($('#url-external-program-tpl').html() || '') ),
        events: {
            'submit #form-program': 'addProgram',
            'change #tipo_convocatoria': 'onFields'
        },
        parameters: {
            'codigo_convocatoria': null,
            'codigo_adjunto': null
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender', 'onReadyFile', 'onCompleteLoadFile');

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

            // Model AttachmentModel
            this.AttachmentModel = new app.AttachmentModel;

            // init collection
            this.usersProgramList = new app.UsersProgramList;

            if(this.model.id){
                this.fieldsShow(this.$el.find('#tipo_convocatoria').val());
            }

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
            this.listenTo( this.AttachmentModel, 'sync', this.responseServerAttachmentModel );
            // this.listenTo( this.AttachmentModel, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            // references
            this.$wrapperProgramUsers = this.$('#wrapper-render-users');
            this.$wrapperProgramPhases = this.$('#wrapper-render-phases');

            // Initialize attributes
            this.$wrapperImgToCrop = this.$('#wrap-program-uploader-tocrop');
            this.$formCreate = this.$('#form-program');


            this.ready();
            this.referenceViews();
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
            this.ready();

            // render uploader and cropper of image
            this.setImgUploaderCrop();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        // Uploader

        renderUploaderFile: function () {
            var _this = this;

            this.uploaderFile = $('#upload-program-editor');

            this.uploaderFile.fineUploader({
                debug: false,
                template: 'qq-attachments-template',
                session: {
                    endpoint: window.Misc.urlFull(Route.route('adjuntos.index')),
                    params: {
                        'codigo_convocatoria': _this.model.get('codigo_convocatoria'),
                    },
                    refreshOnRequest: false
                },
                request: {
                    inputName: 'file',
                    endpoint: window.Misc.urlFull(Route.route('file.upload')),
                    customHeaders: {
                        'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
                        'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
                    },
                    params: {
                        '_token': $('meta[name="csrf-token"]').attr('content'),
                    }
                },
                deleteFile: {
                    enabled: true,
                    endpoint: window.Misc.urlFull(Route.route('adjuntos.index')),
                    customHeaders: {
                        'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
                        'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
                    },
                    params: {
                        '_token': $('meta[name="csrf-token"]').attr('content'),
                        'codigo_convocatoria': this.model.get('codigo_convocatoria'),
                        'codigo_adjunto': this.parameters.codigo_adjunto
                    },
                    // forceConfirm: true,
                    // confirmMessage: window._tp.confirmMessage
                },
                thumbnails: {
                    placeholders: {
                        waitingPath: window.Misc.urlFull('img/waiting-generic.png'),
                        notAvailablePath: window.Misc.urlFull('img/not_available-generic.png')
                    }
                },
                autoUpload: false,
                multiple: true,
                validation: {
                    allowedExtensions: ['doc', 'pdf', 'xlsx', 'pptx'],
                    itemLimit: 0,
                    stopOnFirstInvalidFile: false,
                    sizeLimit: (8 * 1024) * 1024 // 8 MB = (8 * 1024) * 1024 bytes
                },
                // Events handlers
                callbacks: {
                    onSubmitted: _this.onReadyFile,
                    onComplete: this.onCompleteLoadFile,
                    onStatusChange: function (id, oldStatus, newStatus) {
                        console.log(`State Chage: Old ${oldStatus} New ${newStatus}`);
                        if(newStatus == qq.status['UPLOAD_SUCCESSFUL']) {
                            window.setTimeout(function () {
                                var $itemFile = _this.uploaderFile.fineUploader('getItemByFileId', id);
                            }, 500);
                        }
                    }
                },
                dragAndDrop: {
                    extraDropzones: []
                },
                text: {
                    fileInputTitle: 'Carga un archivo',
                    failUpload: 'La carga falló',
                    paused: 'Pausado',
                    waitingForResponse: 'Procesando...',
                },
                messages: window._tp.messages,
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

            // this.uploaderFile.fineUploader('addInitialFiles', [
            //     {
            //         "name": "prueba.jpg",
            //         // "uuid": "a3ef2360-881d-452c-a5f6-a173d5291066",
            //         // "size": "66000",
            //         // "thumbnailUrl": "https://s3.us-west-2.amazonaws.com/static.tuproyecto.com/documents/2019/5/reporte_unico_empodera_20190408160454.xlsx",
            //         // "s3Key": "1032/a3ef2360-881d-452c-a5f6-a173d5291066.jpg",
            //         // "s3Bucket": "myfineuploaderbucket.com"
            //     }
            // ]);
        },

        onReadyFile: function (id, name) {
            var URLactual = window.location;
            console.log(URLactual.href);
            this.ready();
        },

        onCompleteLoadFile: function (id, name, resp) {
            var _this = this;
            var getNameFile = this.getNameFile(resp.file_path);
            var dataAttachment = {
                'direccion_adjunto': resp.file_path,
                'nombre_adjunto': getNameFile,
                'codigo_convocatoria': this.model.get('codigo_convocatoria')
            };
            this.AttachmentModel.save(dataAttachment, { wait: true, patch: true, success: function(){
                // _this.uploaderFile.fineUploader('reset');
                _this.parameters = {"codigo_convocatoria": _this.model.get('codigo_convocatoria'), "codigo_adjunto": _this.AttachmentModel.get('codigo_adjunto') };
                console.log(_this.AttachmentModel.get('codigo_adjunto'));
            }});
        },

        responseServerAttachmentModel: function() {
           console.log(this.parameters);
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            
            // Render view phases
            this.programPhasesListView = new app.ProgramPhasesListView({
                el: this.$wrapperProgramPhases,
                model: this.model,
                collection: this.collection
            });

            this.programPhasesListView.render();

            // Render multiselect channel content
            if( this.$('#section-channel-content').length > 0 ){
                this.channelContentView = new app.ChannelContentView({
                    el: this.$('#section-channel-content'),
                    parameters:{
                        id_contenido: this.model.get('codigo_convocatoria'),
                        tipo_contenido: window._tp.getModule['program']
                    }
                });
            }

            if(this.model.get('codigo_orientacion_convocatoria') == window._tp.orientationProgram['user']){
                
                // Render view users
                this.programUsersListView = new app.ProgramUsersListView({
                    el: this.$el,
                    model: this.model,
                    collection: this.usersProgramList,
                    parameters: {
                        data: {
                            program: this.model.get('codigo_convocatoria')
                        }
                    }
                }); 

                this.programUsersListView.trigger('getdata', {program: this.model.get('codigo_convocatoria')});
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$('#section-content') );
        },

        /**
         * Get name of File, attachment
         */
        getNameFile: function(data) {
            if (data === '') {
                data = null;
                return data;
            } else {
                var splitData = data.split("/");
                return splitData[7];
            }
        },

        /**
        * Add new program
        */
        addProgram: function (e) {
            e.preventDefault();
            this.uploaderFile = $('#upload-program-editor');
            var _this = this;
            var data = window.Misc.formToJson( e.target );
            var getUploads = this.uploaderFile.fineUploader('getUploads', ({
                status: [qq.status.SUBMITTED]
            }));

            if (getUploads.length > 0) {
                this.uploaderFile.fineUploader('uploadStoredFiles');
            } else {
                this.model.save(data, {wait: true, patch: true});
            }
        },

        // Event change field
        onFields: function (e) {
            e.preventDefault();
            this.fieldsShow($(e.target).val());
        },

        // Render section url external and survey
        fieldsShow: function (param) {
            var urlExternalProgram = this.$el.find('#url-external-program');
            var surveyProgram = this.$el.find('#survey-program');

            if( param == window._tp.typeProgram['external'] ){
                urlExternalProgram.html( this.templateUrlExternal );
                $('#survey-section').remove();
            }

            if( param == window._tp.typeProgram['internal'] ){
                surveyProgram.html( this.templateSurvey );
                this.ready();
                $('#url-external-section').remove();
            }
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {
            window.Misc.removeSpinner({
                wrap: this.$('#section-content'),
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('convocatoria.edit',{convocatorium: this.model.get('codigo_convocatoria')}) ) );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },

        // ===============================================================
		//              start of image uploader crop
		// ===============================================================

		/**
		* set image uploader crop
		*/
		setImgUploaderCrop: function () {

			var _this = this;

			this.$wrapperImgToCrop.imageUploaderCrop({
				formCrop: this.$('#form-program'),
				imgCrop: this.$('#img-program-tocrop'),
				previewImg: this.$('#program-preview-tocrop'),
				uploaderImg: this.$('#uploader-program-image'),
				templateImgUploader: 'qq-img-uploader-crop-template',
                btnToCrop: this.$('#btn-to-crop'),
				configImg: {
                    maxWidthImg : 590 * 4,
					maxHeightImg : 354 * 4,
					minWidthImg : 590,
					minHeightImg : 354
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
				cropping: {
					endpoint: document.url + Route.route('file.crop'),
					params: {}
				},
				extraDropzones: [this.$('#image-crop-program')],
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
                                _this.$('[name="imagen_convocatoria"]').val(resp.file_path);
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
                messages: window._tp.messages,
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
