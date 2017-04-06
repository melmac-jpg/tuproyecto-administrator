/**
* Class EditSaleAgreementView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.EditSaleAgreementView = Backbone.View.extend({

		el: '#marketplaces-content',
		template: _.template( ($('#marketplace-form-agreement-tpl').html() || '') ),
		events: {
			'click #add-agreement-activity': 'onAddActivity',
			'click #add-agreement-adviser': 'onAddAdviser',
			'click #add-agreement-deliverable': 'onAddDeliverable',
            'submit #form-create-sale-agreement': 'onStore',
			'click #confirm-sale-agreement': 'onConfirm'
        },
        parameters: {
           sale: null,
           tab: ''
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
        	_.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extend parameters
            if(!_.isUndefined(opts) && _.isObject(opts.parameters))
            	this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init attributes
            this.activitiesList = new ( Backbone.Collection.extend({
            	model: Backbone.Model.extend({ idAttribute: 'codigo_actividad_acuerdo' })
            }) );
            this.advisorsList = new ( Backbone.Collection.extend({
            	model: Backbone.Model.extend({ idAttribute: 'codigo_usuario_acuerdo' })
            }) );
            this.deliverablesList = new ( Backbone.Collection.extend({
            	model: Backbone.Model.extend({ idAttribute: 'codigo_entregable_acuerdo' })
            }) );
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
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

            // Events Listener
            this.listenTo( this.model, 'change:codigo_acuerdo_compra', this.render );
            this.listenTo( this.model, 'change:codigo_compra', this.getSale );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
            this.listenTo( this.activitiesList, 'add', this.addOneActivity );
            this.listenTo( this.advisorsList, 'add', this.addOneAdviser );
            this.listenTo( this.deliverablesList, 'add', this.addOneDeliverable );
            this.listenTo( this.deliverablesList, 'remove', this.removeDeliverable );

            // Events customize
            this.on( 'beforeRender', this.beforeRender );
			this.on( 'afterRender', this.afterRender );
        },

        /**
		* view render
        */
        render: function (model, value) {
        	var attributes = this.model.toJSON();
        	attributes['tab'] = this.parameters.tab;

        	this.$el.html( this.template(attributes) );

        	// Reference to elements
        	this.$formCreate = this.$('#form-edit-sale-agreement');
        	this.$wrapperActivities = this.$('#sale-agreement-activities');
        	this.$wrapperAdvisors = this.$('#sale-agreement-advisors');
        	this.$wrapperDeliverables = this.$('#sale-agreement-deliverables');

        	// fill carts of sale agreement
        	if( this.model.hasChanged('actividad_acuerdo') || this.model.hasChanged('asesor_acuerdo') || this.model.hasChanged('entregable_acuerdo') )
        		this.fillCarts();

        	return this;
        },

        /**
		* fill sale agreement carts
        */
        fillCarts: function () {
        	this.activitiesList.reset({silent:true});
        	this.advisorsList.reset({silent:true});
        	this.deliverablesList.reset({silent:true});

        	this.activitiesList.set( this.model.get('actividad_acuerdo') );
        	this.advisorsList.set( this.model.get('asesor_acuerdo') );
        	this.deliverablesList.set( this.model.get('entregable_acuerdo') );
        },

        /**
		* Fires before of run render function
		*/
		beforeRender: function() {
			//
		},

		/**
		* Fires after of run render function
		*/
		afterRender: function() {
			this.ready();
		},

		/**
		* fires libraries js
		*/
		ready: function () {

			var _this = this;

			// trigger libraries
			if( _.has($.fn, 'foundation') ){
				$(document).foundation('abide', 'reflow');
			}

			// reload plugins
			if( typeof window.initComponent.initConfigForm == 'function' )
				window.initComponent.initConfigForm();

			if( typeof window.initComponent.spinnerTrigger == 'function' && _.has($.fn, 'sspinner') )
				window.initComponent.spinnerTrigger();

			if( typeof window.initComponent.configInputMask == 'function' && _.has($.fn, 'inputmask') )
				window.initComponent.configInputMask();

			if( typeof window.initComponent.datepickerTrigger == 'function' && _.has($.fn, 'datetimepicker') )
				window.initComponent.datepickerTrigger();
		},

		/**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$formCreate );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp ) {
            // response success or error

            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
							(resp.message !== undefined ? resp.message : '')
							: resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var config = {
                'text': text,
                'type': type
            };
            _.extend( this.configAlert, config );

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false,
                'callback': (function (conf, re, _this) {
                    return function () {

                    	if(re.success !== undefined) {
	                        if( re.success ){
	                        	if(re.message) {
	                        		window.Misc.showAlertBox( conf );
	                        	}

	                        	if( _this.model.isNew() || _this.model._changing ) {
	                        		window.app.AppRouter.navigate( Route.route('marketplace.ventas.index'), { trigger: true } );
	                        	}
	                            return;
	                        }
	                        window.Misc.showAlertBox( conf );
                    	}
                    }
                })(this.configAlert, resp, this)
            });
        },

		/**
		* add one activity
		* @param Object activity model
		*/
		addOneActivity: function (activity) {

			var view = new app.SaleAgreementCarView({
				model: activity,
				parameters: _.extend({
					template: 'templateActivity'
				}, this.parameters)
			});

			this.$wrapperActivities.append( view.render().el );

			// reset fieldset inputs
			this.resetFields( this.$formCreate.find('[name="fields_agreement_activities"]') );
		},

		/**
		* add new development activity
		*/
		onAddActivity: function (e) {
			e.preventDefault();

			var data = window.Misc.formToJson(this.$formCreate),
				newData = _.pick(data, 'desc_actividad_acuerdo', 'sesiones_presencial', 'sesiones_virtual', 'resp_actividad_acuerdo', 'fecha_inicial_actividad_acuerdo', 'fecha_final_actividad_acuerdo');
console.log(data);
			// add responsible
			newData[data['resp_actividad_acuerdo']] = true;

			// validate fieldset inputs
			if( this.validateFields($('#fields_agreement_activities').data('parsley-group')) )
				this.activitiesList.add(newData);
		},

		/**
		* add one adviser
		* @param Object advider model
		*/
		addOneAdviser: function (adviser) {

			var view = new app.SaleAgreementCarView({
				model: adviser,
				parameters: _.extend({
					template: 'templateAdviser'
				}, this.parameters)
			});

			this.$wrapperAdvisors.append( view.render().el );

			// reset fieldset inputs
			// this.resetFields( this.$formCreate.find('[name="fields_agreement_advisors"]') );
		},

		/**
		* add new development adviser
		*/
		onAddAdviser: function (e) {
			e.preventDefault();

			var data = window.Misc.formToJson(this.$formCreate),
				newData = _.pick(data, 'nombre_usuario_acuerdo', 'cargo_usuario_acuerdo', 'correo_usuario_acuerdo');

			// validate fieldset inputs
			// if( this.validateFields('[name="fields_agreement_advisors"]') )
				this.advisorsList.add(newData);
		},

		/**
		* add one deliverable
		* @param Object deliverable model
		*/
		addOneDeliverable: function (deliverable) {
			var view = new app.SaleAgreementCarView({
				model: deliverable,
				parameters: _.extend({
					template: 'templateDeliverable'
				}, this.parameters)
			});

			this.$wrapperDeliverables.append( view.render().el );
			this.$('#deliverables_required').val( this.deliverablesList.length || '' );

			// reset fieldset inputs
			// this.resetFields( this.$formCreate.find('[name="fields_agreement_deliverables"]') );
		},

		/**
		* run when it's remove a deliverable
		*/
		removeDeliverable: function () {
			this.$('#deliverables_required').val( this.deliverablesList.length || '' );
		},

		/**
		* add new development deliverable
		*/
		onAddDeliverable: function (e) {
			e.preventDefault();

			var data = window.Misc.formToJson(this.$formCreate),
				newData = _.pick(data, 'descripcion_entregable');

			// validate fieldset inputs
			// if( this.validateFields('[name="fields_agreement_deliverables"]') )
				this.deliverablesList.add(newData);
		},

		/**
		* reset form fields
		* @param parentForm Element
		*/
		resetFields: function (parentForm) {
			// reset inputs
            $(':input', parentForm).not(':button, :submit, :reset, :hidden, :checkbox').val('').removeAttr();

			this.ready();
		},

		/**
		* @param fieldSet String|Element
		* @param e Event|Object with property type
		*/
		validateFields: function (groupValid) {
            this.$formCreate.parsley().validate({group: groupValid, force: true });
			return this.$formCreate.parsley().isValid({group: groupValid, force: true });
		},

		/**
		* store sale agreement
		*/
		onStore: function (e) {
			e.preventDefault();

			var data = window.Misc.formToJson(this.$formCreate),
				storeData = _.pick(data, 'alcance_acuerdo_compra', 'resultados_acuerdo_compra', '_token');

			this.model.get('codigo_compra') || (storeData['codigo_compra'] = this.parameters['sale']);
			storeData['actividad_acuerdo'] = this.activitiesList.toJSON();
			storeData['asesor_acuerdo'] = this.advisorsList.toJSON();
			storeData['entregable_acuerdo'] = this.deliverablesList.toJSON();

			this.model.save(storeData, {patch: true, wait:true});
		},

		/**
		* confirm sale agreement
		*/
		onConfirm: function (e) {
			e.preventDefault();

			var _this = this;

			if( this.acceptConfirm instanceof Backbone.View ) {
				this.acceptConfirm.stopListening();
				this.acceptConfirm.undelegateEvents();
			}

			this.acceptConfirm = new app.ConfirmWindow({
        		model: this.model,
                parameters: {
                    template: _.template($("#sale-agreement-confirm-tpl").html() || ""),
                    titleConfirm: "Confirmar acuerdo de negociación",
	                onConfirm: function () {
						var data = {
							'codigo_acuerdo_compra': _this.model.get('codigo_acuerdo_compra'),
							'_token': $('meta[name="csrf-token"]').attr('content')
						};

						window.Misc.setSpinner( e.currentTarget );
						$.post(window.Misc.urlFull(Route.route('marketplace.compras.acuerdo.confirmar')), data, function(resp, textStatus, xhr) {

							if( resp.success !== undefined ) {
								_this.model.trigger('sync', _this.model, resp);

								if( resp.success ) {
									app.AppRouter.navigate( Route.route('marketplace.compras.index'), { trigger: true } );
								}
							}

						}).always(function () {
							window.Misc.removeSpinner({
								'wrap': e.currentTarget,
								'direct': true
							});
						});
	                }
                }
            });

            this.acceptConfirm.render();
		}
	});

})(jQuery, this, this.document)
