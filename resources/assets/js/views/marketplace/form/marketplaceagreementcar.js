/**
* Class SaleAgreementCarView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.SaleAgreementCarView = Backbone.View.extend({

		tagName: 'tr',
		templateActivity: _.template( ($('#item-agreement-sale-activity-tpl').html() || '') ),
		templateDeliverable: _.template( ($('#item-agreement-sale-deliverable-tpl').html() || '') ),
        templateAdviser: _.template( ($('#item-agreement-sale-adviser-tpl').html() || '') ),
        templateMember: _.template( ($('#item-agreement-sale-businessman-tpl').html() || '') ),
		events: {
			'click .remove-item-agreement'   : 'onRemove',
			'click #confirm-sale-agreement'  : 'onConfirm'
		},
		parameters: {
		   tab: '',
		   template: 'templateActivity'
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
		},

		// view render
		render : function () {
			var attributes = this.model.toJSON();
			attributes['tab'] = this.parameters.tab;

			this.$el.html( this[this.parameters.template](attributes) );

            // instance editing view
            this.editingView = new app.EditingView({ el: this.el, model: this.model });

			return this;
		},

        /**
        * Remove item Agreement
        */
		onRemove: function (e) {
			e.preventDefault();

            var _this = this;

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    dataFilter: {
                        'codigo_acuerdo_compra': this.model.get('codigo_acuerdo_compra')
                    },
                    template: _.template($("#remove-item-agreement-confirm-tpl").html() || ""),
                    titleConfirm: "Eliminar item de acuerdo",
                    callBack: function(stateResp, resp) {

                        // if response is success
                        if(stateResp) {
                            window.Misc.showAlertBox({
                                text: resp.message,
                                type: 'success',
                                closeTime: 5000
                            });

                            this.$el.fadeOut('fast', function() {
                			   this.remove();
                            }.bind(this));
                        }
                    }.bind(this)
                }
            });
            this.acceptConfirm.render();
		}
	});

})(jQuery, this, this.document);
