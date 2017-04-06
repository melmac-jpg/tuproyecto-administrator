/**
* Class SaleAgreementActivityView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.SaleAgreementCarView = Backbone.View.extend({

		tagName: 'tr',
		templateActivity: _.template( ($('#item-agreement-sale-activity-tpl').html() || '') ),
		templateAdviser: _.template( ($('#item-agreement-sale-adviser-tpl').html() || '') ),
		templateDeliverable: _.template( ($('#item-agreement-sale-deliverable-tpl').html() || '') ),
		events: {
			'click .remove-item-agreement': 'onRemove'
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

			return this;
		},

		onRemove: function (e) {
			e.preventDefault();

			!({}).hasOwnProperty.call(this.model, 'collection') || this.model.collection.remove(this.model);

			this.$el.fadeOut('fast', function() {
			   this.remove();
			}.bind(this));
		}
	});

})(jQuery, this, this.document);
