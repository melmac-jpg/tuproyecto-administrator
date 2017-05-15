/**
* Class MarketplaceVouchersList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.MarketplaceVouchersList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('marketplace.vouchers.index') );
        },
        model: app.MarketplaceVoucherModel,

        /**
        * Constructor Method
        */
        initialize : function() {
            //
        }
   });

})(this, this.document);
